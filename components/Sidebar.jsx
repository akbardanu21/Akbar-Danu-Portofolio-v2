"use client";

import { useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faUser,
  faFolderOpen,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { useFullPage } from "@alvalens/react-fullpage-snap";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

const navItems = [
  { icon: faHome, label: "Go to Home section", anchor: "home" },
  { icon: faUser, label: "Go to About section", anchor: "about" },
  { icon: faFolderOpen, label: "Go to Projects section", anchor: "projects" },
  { icon: faEnvelope, label: "Go to Contact section", anchor: "contact" },
];

const spring = {
  type: "spring",
  stiffness: 400,
  damping: 33,
};

const Sidebar = () => {
  const { t } = useLanguage();
  const { moveTo, activeIndex } = useFullPage();
  const [selectedIndex, setSelectedIndex] = useState(activeIndex);
  const [hoverPill, setHoverPill] = useState(null);
  const sidebarRef = useRef(null);

  useEffect(() => {
    setSelectedIndex(activeIndex);
  }, [activeIndex]);

  const moveHoverPill = (event) => {
    const sidebarBounds = sidebarRef.current?.getBoundingClientRect();
    if (!sidebarBounds) return;

    const itemBounds = event.currentTarget.getBoundingClientRect();
    setHoverPill({
      left: itemBounds.left - sidebarBounds.left,
      top: itemBounds.top - sidebarBounds.top,
      width: itemBounds.width,
      height: itemBounds.height,
    });
  };

  const resetHoverPill = () => setHoverPill(null);

  return (
    <div
      ref={sidebarRef}
      onMouseLeave={resetHoverPill}
      className="theme-glass-sidebar hidden md:flex fixed left-0 top-1/4 z-40 flex h-[52vh] w-12 flex-col items-center justify-between overflow-hidden rounded-full p-1"
    >
      <motion.div
        aria-hidden="true"
        className="theme-glass-sidebar-hover pointer-events-none absolute z-[1]"
        initial={false}
        animate={
          hoverPill || {
            left: 4,
            top: 4,
            width: "calc(100% - 8px)",
            height: "calc(100% - 8px)",
          }
        }
        transition={spring}
      />

      <ul
        id="sidebar"
        className="relative z-[2] flex h-full w-full flex-col items-center justify-evenly text-white"
      >
        {navItems.map((item, index) => (
          <li key={item.anchor} data-menuanchor={item.anchor}>
            <button
              type="button"
              aria-label={t(item.label)}
              onMouseEnter={moveHoverPill}
              onFocus={moveHoverPill}
              onClick={() => {
                if (index === selectedIndex) return;
                setSelectedIndex(index);
                moveTo(index);
              }}
              className="relative z-0 flex h-10 w-10 items-center justify-center"
            >
              {selectedIndex === index && (
                <motion.div
                  layoutId="sidebar-active"
                  className="theme-glass-sidebar-active absolute left-1/2 top-1/2 z-0 h-16 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  transition={spring}
                />
              )}
              <FontAwesomeIcon
                icon={item.icon}
                className={`relative z-10 text-xl text-white transition-transform duration-300 ${
                  selectedIndex === index ? "scale-110" : "scale-100"
                }`}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
