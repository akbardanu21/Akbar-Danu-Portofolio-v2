"use client";

import { useEffect, useRef } from "react";

const THEMES = {
  dark: {
    background: "#090414",
    outer: [
      [0, "rgba(139, 92, 246, 0.24)"],
      [0.28, "rgba(124, 58, 237, 0.19)"],
      [0.58, "rgba(91, 33, 182, 0.09)"],
      [1, "rgba(76, 29, 149, 0)"],
    ],
    core: [
      [0, "rgba(192, 132, 252, 0.20)"],
      [0.38, "rgba(168, 85, 247, 0.10)"],
      [1, "rgba(139, 92, 246, 0)"],
    ],
    halo: "rgba(139, 92, 246, 0.045)",
  },
  light: {
    background: "#F7F4FD",
    outer: [
      [0, "rgba(167, 139, 250, 0.20)"],
      [0.30, "rgba(196, 181, 253, 0.17)"],
      [0.62, "rgba(221, 214, 254, 0.10)"],
      [1, "rgba(237, 233, 254, 0)"],
    ],
    core: [
      [0, "rgba(124, 58, 237, 0.10)"],
      [0.40, "rgba(167, 139, 250, 0.07)"],
      [1, "rgba(196, 181, 253, 0)"],
    ],
    halo: "rgba(196, 181, 253, 0.075)",
  },
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let resizeObserver = null;
    let scrollFrame = null;

    const getTheme = () =>
      document.documentElement.dataset.theme === "light" ? "light" : "dark";

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);

      // Match the physical pixel density on Retina displays.
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paintRadialEllipse = (x, y, radiusX, radiusY, stops) => {
      const safeRadiusX = Math.max(1, radiusX);
      const scaleY = radiusY / safeRadiusX;

      context.save();
      context.translate(x, y);
      context.scale(1, scaleY);

      const gradient = context.createRadialGradient(0, 0, 0, 0, 0, safeRadiusX);
      stops.forEach(([stop, color]) => gradient.addColorStop(stop, color));

      context.fillStyle = gradient;
      context.beginPath();
      context.arc(0, 0, safeRadiusX, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const draw = () => {
      if (!width || !height) return;

      const theme = getTheme();
      const palette = THEMES[theme];
      const scrollableHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollProgress = clamp(window.scrollY / scrollableHeight, 0, 1);

      // The glow begins near the top and travels down as the page scrolls.
      const centerY = height * (0.16 + scrollProgress * 0.68);
      const centerX = width * 0.5;

      context.globalAlpha = 1;
      context.globalCompositeOperation = "source-over";
      context.fillStyle = palette.background;
      context.fillRect(0, 0, width, height);

      // A quiet ambient halo keeps the background from looking completely flat.
      paintRadialEllipse(
        centerX,
        centerY - height * 0.18,
        width * 0.88,
        height * 0.84,
        [
          [0, palette.halo],
          [1, "rgba(0, 0, 0, 0)"],
        ]
      );

      // Broad blurred shadow, followed by a smaller soft violet core.
      paintRadialEllipse(
        centerX,
        centerY,
        width * 0.82,
        height * 0.76,
        palette.outer
      );
      paintRadialEllipse(
        centerX,
        centerY - height * 0.035,
        width * 0.48,
        height * 0.43,
        palette.core
      );
    };

    const handleResize = () => {
      resizeCanvas();
      draw();
    };

    const handleScroll = () => {
      if (scrollFrame !== null) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = null;
        draw();
      });
    };

    resizeCanvas();
    draw();

    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", handleResize);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    const themeObserver = new MutationObserver(draw);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame);
      resizeObserver?.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="ambient-background" aria-hidden="true">
      <canvas ref={canvasRef} className="ambient-background-canvas" />
    </div>
  );
}
