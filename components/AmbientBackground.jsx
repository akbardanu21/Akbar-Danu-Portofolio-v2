"use client";

import { useEffect, useRef } from "react";

const RIBBONS = [
  { phase: -1.18, speed: 0.000052, offset: -0.052, amplitude: 0.132, thickness: 0.126, opacity: 0.76 },
  { phase: -0.42, speed: -0.000044, offset: -0.018, amplitude: 0.145, thickness: 0.102, opacity: 0.72 },
  { phase: 0.34, speed: 0.000039, offset: 0.028, amplitude: 0.126, thickness: 0.115, opacity: 0.78 },
  { phase: 1.08, speed: -0.000048, offset: 0.058, amplitude: 0.142, thickness: 0.088, opacity: 0.68 },
  { phase: 2.06, speed: 0.000035, offset: -0.032, amplitude: 0.118, thickness: 0.096, opacity: 0.66 },
  { phase: 2.82, speed: -0.000041, offset: 0.012, amplitude: 0.151, thickness: 0.078, opacity: 0.62 },
];

const THEMES = {
  dark: {
    background: "#090414",
    stops: [
      [0, "rgba(109, 40, 217, 0)"],
      [0.18, "rgba(139, 92, 246, 0.16)"],
      [0.43, "rgba(168, 85, 247, 0.31)"],
      [0.62, "rgba(192, 132, 252, 0.22)"],
      [0.82, "rgba(139, 92, 246, 0.12)"],
      [1, "rgba(124, 58, 237, 0)"],
    ],
    edge: "rgba(216, 180, 254, 0.78)",
    lowerEdge: "rgba(168, 85, 247, 0.52)",
    sheen: "rgba(245, 231, 255, 0.30)",
    glow: "rgba(168, 85, 247, 0.72)",
  },
  light: {
    background: "#F7F4FD",
    stops: [
      [0, "rgba(139, 92, 246, 0)"],
      [0.18, "rgba(139, 92, 246, 0.10)"],
      [0.43, "rgba(124, 58, 237, 0.22)"],
      [0.62, "rgba(168, 85, 247, 0.17)"],
      [0.82, "rgba(139, 92, 246, 0.08)"],
      [1, "rgba(124, 58, 237, 0)"],
    ],
    edge: "rgba(124, 58, 237, 0.44)",
    lowerEdge: "rgba(168, 85, 247, 0.30)",
    sheen: "rgba(255, 255, 255, 0.58)",
    glow: "rgba(168, 85, 247, 0.24)",
  },
};

export default function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });

    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let frameId = null;
    let resizeObserver = null;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const getTheme = () =>
      document.documentElement.dataset.theme === "light" ? "light" : "dark";

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);

      // Keep the backing store sharp on Retina screens without excessive GPU use.
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.imageSmoothingEnabled = true;
    };

    const drawRibbon = (layer, time, palette, theme, index) => {
      const centerY = height * 0.565 + layer.offset * height;
      const amplitude = Math.max(34, height * layer.amplitude);
      const baseThickness = Math.max(28, height * layer.thickness);
      const sampleCount = Math.max(150, Math.ceil(width / 5));
      const upper = [];
      const lower = [];
      const inner = [];
      let minY = height;
      let maxY = 0;

      for (let i = 0; i <= sampleCount; i += 1) {
        const progress = i / sampleCount;
        const x = -width * 0.08 + progress * width * 1.16;
        const angle = progress * Math.PI * 3.35 + layer.phase + time * layer.speed;
        const broadWave = Math.sin(angle) * amplitude;
        const secondaryWave = Math.sin(angle * 0.53 + layer.phase * 1.7) * amplitude * 0.24;
        const fineWave = Math.cos(angle * 1.72 - layer.phase * 0.8) * amplitude * 0.075;
        const center = centerY + broadWave + secondaryWave + fineWave;
        const organicWidth =
          0.76 +
          0.22 * Math.sin(angle * 0.72 + layer.phase * 2.3) +
          0.10 * Math.cos(angle * 1.85 - layer.phase);
        const halfWidth = baseThickness * Math.max(0.40, organicWidth) * 0.5;
        const topY = center - halfWidth;
        const bottomY = center + halfWidth;

        upper.push({ x, y: topY });
        lower.push({ x, y: bottomY });
        inner.push({ x, y: topY + halfWidth * 0.34 });
        minY = Math.min(minY, topY);
        maxY = Math.max(maxY, bottomY);
      }

      context.save();
      context.globalCompositeOperation = theme === "dark" ? "screen" : "source-over";
      context.globalAlpha = layer.opacity * (0.94 + (index % 3) * 0.025);

      const fill = context.createLinearGradient(0, minY, 0, maxY);
      palette.stops.forEach(([stop, color]) => fill.addColorStop(stop, color));

      context.beginPath();
      upper.forEach((point, pointIndex) => {
        if (pointIndex === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      });
      for (let i = lower.length - 1; i >= 0; i -= 1) {
        context.lineTo(lower[i].x, lower[i].y);
      }
      context.closePath();
      context.fillStyle = fill;
      context.fill();

      const edgeGradient = context.createLinearGradient(0, 0, width, 0);
      edgeGradient.addColorStop(0, "rgba(192, 132, 252, 0.04)");
      edgeGradient.addColorStop(0.22, palette.edge);
      edgeGradient.addColorStop(0.52, theme === "dark" ? "rgba(233, 213, 255, 0.86)" : "rgba(168, 85, 247, 0.48)");
      edgeGradient.addColorStop(0.78, palette.edge);
      edgeGradient.addColorStop(1, "rgba(192, 132, 252, 0.04)");

      context.strokeStyle = edgeGradient;
      context.lineWidth = 1.15;
      context.shadowColor = palette.glow;
      context.shadowBlur = theme === "dark" ? 10 : 4;

      context.beginPath();
      upper.forEach((point, pointIndex) => {
        if (pointIndex === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      });
      context.stroke();

      context.shadowBlur = theme === "dark" ? 5 : 2;
      context.strokeStyle = palette.lowerEdge;
      context.lineWidth = 0.85;
      context.beginPath();
      lower.forEach((point, pointIndex) => {
        if (pointIndex === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      });
      context.stroke();

      // A fine inner reflection creates the folded, layered silk appearance.
      context.globalAlpha *= theme === "dark" ? 0.72 : 0.60;
      context.shadowBlur = theme === "dark" ? 7 : 3;
      context.strokeStyle = palette.sheen;
      context.lineWidth = 0.8;
      context.beginPath();
      inner.forEach((point, pointIndex) => {
        if (pointIndex === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      });
      context.stroke();
      context.restore();
    };

    const draw = (time = 0) => {
      if (!width || !height) return;

      const theme = getTheme();
      const palette = THEMES[theme];
      context.globalAlpha = 1;
      context.globalCompositeOperation = "source-over";
      context.fillStyle = palette.background;
      context.fillRect(0, 0, width, height);

      RIBBONS.forEach((layer, index) => {
        drawRibbon(layer, time, palette, theme, index);
      });
    };

    const render = (time) => {
      draw(time);
      if (!motionQuery.matches) {
        frameId = window.requestAnimationFrame(render);
      } else {
        frameId = null;
      }
    };

    const restartAnimation = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
      render(performance.now());
    };

    resizeCanvas();
    draw(performance.now());

    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
        draw(performance.now());
      });
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", resizeCanvas);
      window.addEventListener("resize", () => draw(performance.now()));
    }

    const themeObserver = new MutationObserver(() => draw(performance.now()));
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    motionQuery.addEventListener?.("change", restartAnimation);
    if (!motionQuery.matches) {
      frameId = window.requestAnimationFrame(render);
    }

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      themeObserver.disconnect();
      motionQuery.removeEventListener?.("change", restartAnimation);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="ambient-background" aria-hidden="true">
      <canvas ref={canvasRef} className="ambient-background-canvas" />
    </div>
  );
}
