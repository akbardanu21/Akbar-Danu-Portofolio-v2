"use client";

import { motion } from "framer-motion";

const ShinyButton = ({ children, className = "", ...props }) => {
  return (
    <motion.a
      className={`atlas-shiny-button ${className}`}
      initial={{ "--x": "100%", scale: 1 }}
      animate={{ "--x": "-100%" }}
      whileTap={{ scale: 0.97 }}
      transition={{
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 1,
        type: "spring",
        stiffness: 20,
        damping: 15,
        mass: 2,
        scale: {
          type: "spring",
          stiffness: 10,
          damping: 5,
          mass: 0.1,
        },
      }}
      {...props}
    >
      <span className="atlas-shiny-mask relative z-10 block h-full w-full font-light tracking-wide">
        {children}
      </span>
      <span
        className="atlas-shiny-overlay pointer-events-none absolute inset-0 block rounded-[inherit] p-px"
        aria-hidden="true"
      />
    </motion.a>
  );
};

export default ShinyButton;
