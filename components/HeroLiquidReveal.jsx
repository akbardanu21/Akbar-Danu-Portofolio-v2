"use client"

import dynamic from "next/dynamic"

const MaskCursorCanvas = dynamic(
  () => import("./MaskCursorCanvas"),
  { ssr: false }
)

const maskSettings = {
  intensity: 0.73,
  scale: 0.1,
  viscosity: 0.59,
  decay: 0.96,
  distortionStrength: 0.002,
  revealSize: 1.9,
  edgeSoftness: 0.1,
  lightIntensity: 0.24,
  specularPower: 1,
}

export default function HeroLiquidReveal() {
  return (
    <div
      className="hero-liquid-background pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
      style={{ backgroundImage: "url('/image/Untitled%20Design.png')" }}
    >
      <MaskCursorCanvas
        baseImage="/image/Untitled%20Design.png"
        revealImage="/image/Bertato%20Leher.png"
        settings={maskSettings}
      />
    </div>
  )
}
