"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const generator = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const environment = generator.fromScene(room, 0.04);

    scene.environment = environment.texture;
    scene.environmentIntensity = 1.25;

    return () => {
      scene.environment = null;
      environment.texture.dispose();
      generator.dispose();
    };
  }, [gl, scene]);

  return null;
}

function SavageModel() {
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
  return (
    <div className="h-full w-full" aria-label="rotating three-dimensional savage logo" role="img">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7], fov: 34, near: 0.1, far: 100 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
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
          <SavageModel />
        </Suspense>
      </Canvas>
    </div>
  );
}
