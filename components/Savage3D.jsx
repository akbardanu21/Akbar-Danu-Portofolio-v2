"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

class SavageRenderBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Savage 3D viewer failed:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <img
          src="/Savage.png"
          alt="Savage logo"
          className="h-full w-full object-contain"
        />
      );
    }

    return this.props.children;
  }
}

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    let generator;
    let environment;

    try {
      generator = new THREE.PMREMGenerator(gl);
      const room = new RoomEnvironment();
      environment = generator.fromScene(room, 0.04);
      scene.environment = environment.texture;
      scene.environmentIntensity = 1.1;
    } catch (error) {
      console.warn("Savage studio reflections unavailable:", error);
    }

    return () => {
      scene.environment = null;
      environment?.dispose();
      generator?.dispose();
    };
  }, [gl, scene]);

  return null;
}

function SavageModel({ onLoaded }) {
  const gltf = useLoader(GLTFLoader, "/savage-3d.glb");
  const rotatingGroup = useRef();

  const { model, offset, scale } = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(cloned);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    const largestDimension = Math.max(size.x, size.y, size.z, 0.001);
    const fitScale = 3.5 / largestDimension;

    return {
      model: cloned,
      offset: [
        -center.x * fitScale,
        -center.y * fitScale,
        -center.z * fitScale,
      ],
      scale: fitScale,
    };
  }, [gltf.scene]);

  useEffect(() => {
    onLoaded();
  }, [onLoaded]);

  useFrame((_, delta) => {
    if (rotatingGroup.current) {
      rotatingGroup.current.rotation.y += delta * 0.42;
    }
  });

  return (
    <group ref={rotatingGroup}>
      <primitive object={model} position={offset} scale={scale} />
    </group>
  );
}

export default function Savage3D() {
  const containerRef = useRef(null);
  const isInViewportRef = useRef(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [modelLoaded, setModelLoaded] = useState(false);
  const markLoaded = useCallback(() => setModelLoaded(true), []);

  useEffect(() => {
    // Match the site's mobile layout, including touch-first devices.
    const mobileQuery = window.matchMedia(
      "(max-width: 767px), (hover: none) and (pointer: coarse)"
    );

    const updateDeviceMode = () => {
      setIsMobile(mobileQuery.matches);
      if (!mobileQuery.matches) {
        // Desktop keeps the original always-running rotation behavior.
        setIsActive(true);
      }
    };

    updateDeviceMode();
    mobileQuery.addEventListener?.("change", updateDeviceMode);

    return () => {
      mobileQuery.removeEventListener?.("change", updateDeviceMode);
    };
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setIsActive(true);
      return;
    }

    const element = containerRef.current;
    if (!element) return;

    const updateActiveState = () => {
      setIsActive(
        isInViewportRef.current && document.visibilityState === "visible"
      );
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          isInViewportRef.current =
            entry.isIntersecting && entry.intersectionRatio >= 0.15;
          updateActiveState();
        },
        { threshold: [0, 0.15] }
      );

      observer.observe(element);

      const handleVisibilityChange = () => updateActiveState();
      document.addEventListener("visibilitychange", handleVisibilityChange);

      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      };
    }

    // Fallback for mobile browsers without IntersectionObserver support.
    isInViewportRef.current = true;
    updateActiveState();

    const handleVisibilityChange = () => updateActiveState();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isMobile]);

  useEffect(() => {
    if (!isActive) setModelLoaded(false);
  }, [isActive]);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full"
      aria-label="rotating three-dimensional savage logo"
      role="img"
    >
      {(!isActive || !modelLoaded) && (
        <img
          src="/Savage.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-contain"
        />
      )}

      {isActive && (
        <SavageRenderBoundary>
          <Canvas
            dpr={[1, 1.25]}
            camera={{ position: [0, 0, 7], fov: 34, near: 0.1, far: 100 }}
            gl={{
              alpha: true,
              antialias: false,
              powerPreference: "low-power",
              failIfMajorPerformanceCaveat: false,
            }}
            fallback={
              <img
                src="/Savage.png"
                alt="Savage logo"
                className="h-full w-full object-contain"
              />
            }
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
              gl.outputColorSpace = THREE.SRGBColorSpace;
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.15;
            }}
          >
            <Suspense fallback={null}>
              <StudioEnvironment />
              <ambientLight intensity={0.85} />
              <directionalLight position={[4, 5, 6]} intensity={2.4} color="#ffffff" />
              <directionalLight position={[-4, 1, -3]} intensity={1.8} color="#ff7048" />
              <pointLight position={[-3, -1, 2]} intensity={24} distance={12} color="#ff5a36" />
              <SavageModel onLoaded={markLoaded} />
            </Suspense>
          </Canvas>
        </SavageRenderBoundary>
      )}
    </div>
  );
}
