"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const FONT_FAMILIES = [
  "var(--font-jost), sans-serif",
  "var(--font-poppins), sans-serif",
  "Georgia, serif",
  '"Times New Roman", serif',
  '"Trebuchet MS", sans-serif',
  '"Courier New", monospace',
  '"Arial Black", sans-serif',
];

function getDifferentFont(currentFont) {
  const choices = FONT_FAMILIES.filter((font) => font !== currentFont);
  return choices[Math.floor(Math.random() * choices.length)];
}

function getSmallOffset() {
  return {
    x: (Math.random() - 0.5) * 2.4,
    y: (Math.random() - 0.5) * 2.4,
  };
}

function AnimatedLetter({ character, index, velocityFont, velocityMove }) {
  const [fontFamily, setFontFamily] = useState(
    FONT_FAMILIES[index % FONT_FAMILIES.length]
  );
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return undefined;

    const fontTimer = window.setInterval(() => {
      setFontFamily((current) => getDifferentFont(current));
    }, Math.max(250, velocityFont));

    const moveTimer = window.setInterval(() => {
      setOffset(getSmallOffset());
    }, Math.max(500, velocityMove));

    return () => {
      window.clearInterval(fontTimer);
      window.clearInterval(moveTimer);
    };
  }, [velocityFont, velocityMove]);

  return (
    <motion.span
      aria-hidden="true"
      className="inline-block leading-none"
      style={{
        fontFamily,
        fontWeight: 700,
        letterSpacing: "0.015em",
        textShadow: "0 0 3px rgba(255, 255, 255, 0.16)",
      }}
      animate={{ x: offset.x, y: offset.y }}
      transition={{
        x: { duration: 0.5, ease: "easeInOut" },
        y: { duration: 0.5, ease: "easeInOut" },
      }}
    >
      {character}
    </motion.span>
  );
}

export default function LokiTextEffect({
  text,
  velocityFont = 800,
  velocityMove = 1800,
  className = "",
}) {
  return (
    <span
      className={`loki-name-effect inline-flex items-center whitespace-nowrap gap-[0.015em] ${className}`}
      aria-label={text}
    >
      {Array.from(text).map((character, index) =>
        character === " " ? (
          <span key={index} aria-hidden="true" className="inline-block w-[0.28em]" />
        ) : (
          <AnimatedLetter
            key={index}
            character={character}
            index={index}
            velocityFont={velocityFont}
            velocityMove={velocityMove}
          />
        )
      )}
    </span>
  );
}
