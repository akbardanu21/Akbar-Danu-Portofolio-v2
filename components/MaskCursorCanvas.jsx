"use client"

import { Canvas } from "@react-three/fiber"
import MaskCursorEffect from "./MaskCursorEffect"

export default function MaskCursorCanvas({ baseImage, revealImage, settings }) {
  return (
    <div className="absolute inset-0 h-full w-full">
      <Canvas
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        camera={{
          position: [0, 0, 5],
          fov: 50,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#0a0a0a"]} />
        <MaskCursorEffect
          baseImage={baseImage}
          revealImage={revealImage}
          settings={settings}
        />
      </Canvas>
    </div>
  )
}
