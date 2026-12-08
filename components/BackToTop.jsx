"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useFullPage } from "@alvalens/react-fullpage-snap";
import { useLanguage } from "@/components/LanguageProvider";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}

function BackToTopButton({ onClick, label, visible, mobileUnderNav = false }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`back-to-top-button ${mobileUnderNav ? "back-to-top-button--under-nav" : ""} theme-glass-control flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-300 ${
        visible
          ? "visible translate-y-0 opacity-100"
          : "invisible pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowIcon />
    </button>,
    document.body
  );
}

export default function BackToTop() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // The homepage uses FullPageProvider and has its own section navigation.
    if (pathname === "/") {
      setVisible(false);
      return;
    }

    const updateVisibility = () => {
      setVisible(window.scrollY > 280);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, [pathname]);

  if (pathname === "/") return null;

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <BackToTopButton
      onClick={scrollToTop}
      label={t("Back to top")}
      visible={visible}
      mobileUnderNav
    />
  );
}

export function HomeBackToTop() {
  const { activeIndex, moveTo } = useFullPage();
  const { t } = useLanguage();
  const visible = activeIndex > 0;

  return (
    <BackToTopButton
      onClick={() => moveTo(0)}
      label={t("Back to top")}
      visible={visible}
    />
  );
}
