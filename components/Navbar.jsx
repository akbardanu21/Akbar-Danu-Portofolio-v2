"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/components/LanguageProvider";
import LokiTextEffect from "@/components/LokiTextEffect";

const navVariant = {
  open: {
    clipPath: "circle(2000px at calc(100% - 40px) 40px)",
    transition: { type: "tween", duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  closed: {
    clipPath: "circle(0px at calc(100% - 40px) 40px)",
    transition: { delay: 0.3, type: "tween", duration: 0.3, ease: [0.4, 0, 1, 1] },
  },
};

const itemVariants = {
  open: (custom) => ({
    opacity: 1,
    x: 0,
    transition: { delay: custom, type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  }),
  closed: {
    opacity: 0,
    x: -80,
    transition: { type: "tween", duration: 0.2 },
  },
};

const NavItems = ({ isNavOpen, setIsNavOpen }) => {
  const { t } = useLanguage();
  const items = [
    { href: "/#home", label: "Home", delay: 0.1 },
    { href: "/about", label: "About", delay: 0.2 },
    { href: "/projects", label: "Projects", delay: 0.3 },
    { href: "/#contact", label: "Contact", delay: 0.4 },
  ];

  return (
    <motion.div
      className="fixed z-[45] w-full h-screen flex items-center justify-center overflow-hidden"
      variants={navVariant}
      animate={isNavOpen ? "open" : "closed"}
      initial={false}
    >
      <div className="theme-glass-menu relative flex flex-col items-center space-x-8 min-h-[100vh] min-w-[100vw]">
        <div className="flex flex-col items-center space-y-8 my-auto mx-0 z-50">
          <motion.h1
            variants={itemVariants}
            animate={isNavOpen ? "open" : "closed"}
            className="text-6xl font-bold text-white"
          >
            {t("Menu")}
          </motion.h1>
          {items.map((item) => (
            <Link href={item.href} key={item.label}>
              <div className="theme-glass-menu-item text-2xl font-bold text-white" onClick={() => setIsNavOpen(false)}>
                <motion.h2
                  className="text-white hover:text-[#D8A1B0] transition-colors duration-300"
                  variants={itemVariants}
                  animate={isNavOpen ? "open" : "closed"}
                  custom={item.delay}
                >
                  {t(item.label)}
                </motion.h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const navRef = useRef(null);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const currentTheme = document.documentElement.dataset.theme || "dark";
    setTheme(currentTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`navbar px-3 md:px-24 w-screen fixed transition-colors ease duration-500 ${isNavOpen ? "backdrop-filter backdrop-blur-md bg-purple-950 bg-opacity-70" : "backdrop-filter backdrop-blur-md"} inset-0 bg-opacity-50 flex flex-row justify-between items-center h-16 z-50`}
      >
        <div>
          <h1 className="text-2xl ml-2 md:ml-0 text-white transition-colors ease duration-500 leading-none">
            <LokiTextEffect text="M.Akbar Danu" velocityFont={850} velocityMove={1800} />
          </h1>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <div
            className="language-toggle flex h-10 items-center rounded-full border p-1"
            role="group"
            aria-label={language === "en" ? t("Switch language to Indonesian") : t("Switch language to English")}
          >
            <button
              type="button"
              aria-pressed={language === "en"}
              aria-label="English"
              onClick={() => setLanguage("en")}
              className={`language-toggle-option rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-300 ${language === "en" ? "language-toggle-active" : "language-toggle-inactive"}`}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={language === "id"}
              aria-label="Bahasa Indonesia"
              onClick={() => setLanguage("id")}
              className={`language-toggle-option rounded-full px-2.5 py-1 text-xs font-semibold transition-all duration-300 ${language === "id" ? "language-toggle-active" : "language-toggle-inactive"}`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            aria-label={theme === "dark" ? t("Activate light theme") : t("Activate dark theme")}
            title={theme === "dark" ? t("Light theme") : t("Dark theme")}
            onClick={toggleTheme}
            className="theme-toggle flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300"
          >
            <FontAwesomeIcon icon={theme === "dark" ? faSun : faMoon} />
          </button>

          <button
            type="button"
            aria-label={isNavOpen ? t("Close menu") : t("Open menu")}
            aria-expanded={isNavOpen}
            className="burger button flex flex-col justify-center items-center space-y-1.5"
            onClick={() => setIsNavOpen((current) => !current)}
          >
            <div className={`w-10 h-1 bg-purple-400 rounded-full transition-all ease duration-300 ${isNavOpen ? "rotate-45 translate-y-[2px]" : ""}`} />
            <div className={`w-10 h-1 bg-purple-400 rounded-full transition-all ease duration-300 ${isNavOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      <NavItems isNavOpen={isNavOpen} setIsNavOpen={setIsNavOpen} />
    </>
  );
};

export default Navbar;
