
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FullPageWrapper, Section, useFullPage } from "@alvalens/react-fullpage-snap";

// components
import Button from "@/components/Button";
import ShinyButton from "@/components/ShinyButton";
import HeroLiquidReveal from "@/components/HeroLiquidReveal";
import MeAbout from "@/public/image/me1.webp";
import Setup from "@/public/image/setup.webp";
import ProjectAll from "@/public/image/projects.png";
import Hr from "@/components/Hr";

// icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faLinkedin,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/components/LanguageProvider";

const Savage3DCanvas = dynamic(() => import("@/components/Savage3D"), {
  ssr: false,
  loading: () => <div className="h-full w-full" aria-hidden="true" />,
});

function MobileSavageLogo() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(max-width: 767px), (hover: none) and (pointer: coarse)"
    );
    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  return isMobile ? <Savage3DCanvas /> : null;
}

function ScrollIndicator() {
  const { t } = useLanguage();
  const { activeIndex } = useFullPage();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (activeIndex !== 0) setDismissed(true);
  }, [activeIndex]);

  return (
    <AnimatePresence>
      {activeIndex === 0 && !dismissed && (
        <motion.div
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.6, delay: 1.2 } }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
        >
          <span className="text-[10px] uppercase tracking-[4px] text-purple-300 font-medium">
            {t("Scroll")}
          </span>
          <motion.div
            className="w-[1.5px] h-14 bg-[#4D1821] origin-top"
            animate={{
              scaleY: [0, 1, 1],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.5, 1],
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const MyPage = () => {
  const { t } = useLanguage();

  return (
    <FullPageWrapper>
      {/* hero section */}
      <Section>
        <div className="hero-home relative isolate flex min-h-screen w-full items-center overflow-hidden">
          <HeroLiquidReveal />
          <div className="hero-home-overlay pointer-events-none absolute inset-0 z-[1]" />

          <div className="relative z-10 mx-auto flex min-h-screen w-[88%] max-w-screen-2xl flex-col items-center justify-center gap-5 py-24 md:translate-x-[2vw] md:flex-row md:justify-between md:gap-8 md:py-20">
            <motion.div
              className="flex w-full flex-col items-center justify-center text-center md:w-[52%] md:max-w-[52%] md:items-start md:text-start"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ type: "spring" }}
            >
            <motion.h1
              className="mobile-intro-copy my-2 text-white text-4xl sm:text-5xl md:text-6xl lg:text-6xl 2xl:text-8xl font-bold whitespace-nowrap md:my-5"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              M.Akbar Danu
            </motion.h1>

            <motion.p
              className="mobile-intro-copy title text-md 2xl:text-xl mt-4 tracking-wider text-gray-200 leading-[1.7rem]"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
            >
              {t("Hello, I am Dan, an adaptable professional with over 2 years of experience in production, sales, customer service, and administration, while also working as a freelance graphic designer with an interest in visual communication and creative development.")}
            </motion.p>

            <motion.div
              className="mobile-intro-copy buttons flex flex-row justify-center items-center space-x-4 mt-10"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              <ShinyButton
                href="/docs/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="title theme-button theme-glass-control glass-cv-button mr-3 rounded-2xl px-8 py-2 shadow-md backdrop-blur-md transition duration-300 ease-in-out theme-button-primary"
                aria-label={t("Download CV")}
              >
                {t("Download CV")}
              </ShinyButton>
              <ShinyButton
                href="#contact"
                className="title theme-button theme-glass-control glass-cv-button mr-3 rounded-2xl px-8 py-2 shadow-md backdrop-blur-md transition duration-300 ease-in-out theme-button-secondary"
                aria-label={t("Contact Me")}
              >
                {t("Contact Me")}
              </ShinyButton>
            </motion.div>
            </motion.div>

            <motion.div
              className="relative mt-3 hidden w-full items-center justify-center md:mt-6 md:flex md:w-[44%] md:max-w-[560px]"
              initial={{ opacity: 0, x: 90, scale: 0.88 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.45, duration: 0.9, type: "spring" }}
            >
              <motion.div
                className="relative h-[min(60vw,340px)] w-[min(72vw,420px)] sm:h-[min(64vw,400px)] sm:w-[min(64vw,400px)] md:h-[min(42vw,520px)] md:w-[min(42vw,520px)]"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity }}
              >
                <Savage3DCanvas />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* about me section */}
      <Section className="home-content-section">
        <div className="mobile-home-layout relative flex min-h-[100svh] w-full flex-col items-center justify-start gap-6 px-5 py-8 md:min-h-0 md:h-screen md:w-screen md:gap-4 md:p-10 md:justify-center md:overflow-hidden">
          <div className="mobile-home-image-wrapper savage-projects-logo-wrapper z-0 order-1 mb-0 flex w-full justify-center md:order-none md:w-auto md:mb-0 md:block md:absolute md:top-1/2 md:right-[10%] md:-translate-y-1/2">
            <motion.div
              className="mobile-home-image relative bg-slate-300 rounded-sm h-[clamp(190px,32svh,270px)] md:h-[60vh] w-[min(76vw,420px)] md:w-[30vw] grayscale hover:grayscale-0"
              initial={{ x: 300, opacity: 0, z: -100 }}
              whileInView={{ x: 0, opacity: 1, z: 0 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 100, damping: 20 }}
            >
              <Image
                src={MeAbout}
                fill
                sizes="(max-width: 768px) 80vw, 30vw"
                className="object-cover"
                alt="Akbar Danu"
                loading="eager"
                placeholder="blur"
              />
            </motion.div>
          </div>

          <div className="mobile-hero-copy mobile-project-copy z-10 relative order-2 w-full max-w-[560px] md:max-w-none md:order-none md:absolute md:w-auto md:left-[10%] md:top-1/3 col-span-2 flex flex-col justify-center items-start md:items-start text-start px-4 md:px-10 py-0 md:py-5">
            <motion.h1
              className="theme-home-section-title text-white text-5xl md:text-8xl font-bold"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring" }}
            >
              {t("About Me")}
            </motion.h1>
            <Hr />
            <motion.p
              className="title text-xl mt-4 tracking-wider text-gray-200 leading-[1.7rem] mb-5"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              {t("A brief introduction to my professional journey.")}
            </motion.p>
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              <Button variation="primary">
                <Link href="/about">{t("Learn More")}</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* projects section */}
      <Section className="home-content-section">
        <div className="mobile-home-layout relative flex min-h-[100svh] w-full flex-col items-center justify-start gap-6 px-5 py-8 md:min-h-0 md:h-screen md:w-screen md:gap-4 md:p-10 md:justify-center md:overflow-hidden">
          {/* mobile: Savage logo */}
          <div className="mobile-home-image-wrapper savage-projects-logo-wrapper z-0 order-1 mb-0 flex w-full justify-center md:hidden">
            <motion.div
              className="savage-projects-logo-frame relative h-[clamp(220px,38svh,320px)] w-[min(82vw,420px)]"
              initial={{ y: 35, opacity: 0, scale: 0.92 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, type: "spring", stiffness: 100, damping: 20 }}
            >
              <MobileSavageLogo />
            </motion.div>
          </div>

          {/* desktop: restore original projects image */}
          <div className="mobile-home-image-wrapper projects-desktop-image-wrapper z-0 order-1 mb-0 hidden w-full justify-center md:order-none md:block md:w-auto md:mb-0 md:absolute md:top-1/2 md:right-[10%] md:-translate-y-1/2">
            <motion.div
              className="mobile-home-image relative bg-slate-300 rounded-sm h-[clamp(190px,32svh,270px)] md:h-[60vh] w-[min(76vw,420px)] md:w-[30vw] grayscale hover:grayscale-0"
              initial={{ x: 300, opacity: 0, z: -100 }}
              whileInView={{ x: 0, opacity: 1, z: 0 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 100, damping: 20 }}
            >
              <Image
                src={ProjectAll}
                fill
                sizes="(max-width: 768px) 80vw, 30vw"
                className="object-cover"
                alt="Akbar Danu Projects"
                loading="eager"
                placeholder="blur"
              />
            </motion.div>
          </div>

          <div className="mobile-hero-copy z-10 relative order-2 w-full max-w-[560px] md:max-w-none md:order-none md:absolute md:w-auto md:left-[10%] md:top-1/3 col-span-2 flex flex-col justify-center items-start md:items-start text-start px-4 md:px-10 py-0 md:py-5">
            <motion.h1
              className="theme-home-section-title text-white text-5xl md:text-8xl font-bold"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring" }}
            >
              {t("My Projects")}
            </motion.h1>
            <Hr />
            <motion.p
              className="title text-xl mt-4 tracking-wider text-gray-200 leading-[1.7rem] mb-5"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              {t("Selected works and projects I have built over the years.")}
              <br />
              <span className="text-gray-200">
                {t("More projects are currently in progress.")}
              </span>
            </motion.p>
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              <Button variation="primary">
                <Link href="/projects">Learn More</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* contact section */}
      <Section className="home-content-section">
        <div className="mobile-home-layout relative flex min-h-[100svh] w-full flex-col items-center justify-start gap-6 px-5 py-8 md:min-h-0 md:h-screen md:w-screen md:gap-4 md:p-10 md:justify-center md:overflow-hidden">
          <div className="mobile-home-image-wrapper z-0 order-1 mb-0 flex w-full justify-center md:order-none md:w-auto md:mb-0 md:block md:absolute md:top-1/2 md:right-[10%] md:-translate-y-1/2">
            <motion.div
              className="mobile-home-image relative bg-slate-300 rounded-sm h-[clamp(190px,32svh,270px)] md:h-[60vh] w-[min(76vw,420px)] md:w-[30vw] grayscale hover:grayscale-0"
              initial={{ x: 300, opacity: 0, z: -100 }}
              whileInView={{ x: 0, opacity: 1, z: 0 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 100, damping: 20 }}
            >
              <Image
                src={Setup}
                fill
                sizes="(max-width: 768px) 80vw, 30vw"
                className="object-cover"
                alt="Akbar Danu"
                loading="eager"
                placeholder="blur"
              />
            </motion.div>
          </div>

          <div
            id="contact"
            className="mobile-hero-copy mobile-contact-copy z-10 relative order-2 w-full max-w-[560px] md:max-w-none md:order-none md:absolute md:w-auto md:left-[10%] md:top-1/3 col-span-2 flex flex-col justify-center items-start md:items-start text-start px-4 md:px-10 py-0 md:py-5"
          >
            <motion.h1
              className="theme-home-section-title text-white text-5xl md:text-8xl font-bold"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring" }}
            >
              {t("Get In Touch")}
            </motion.h1>
            <Hr />

            <motion.p
              className="title text-xl mt-3 md:mt-4 tracking-wider text-gray-200 leading-[1.7rem] mb-3 md:mb-5 max-w-2xl"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              {t("I am open to freelance opportunities and collaboration on creative and digital projects. If you have an idea or project to discuss, feel free to reach out.")}
            </motion.p>

            {/* professional availability */}
            <motion.div
              className="flex flex-wrap items-center gap-2 md:gap-3 mb-2 md:mb-5"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              aria-label={t("Professional availability")}
            >
              <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs md:text-sm font-medium tracking-wide text-emerald-200 theme-availability-status">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                {t("Available for Freelance")}
              </span>
              <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-xs md:text-sm font-medium tracking-wide text-sky-200 theme-availability-status">
                <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
                {t("Open to Collaboration")}
              </span>
            </motion.div>

            <motion.p
              className="title text-xl mt-2 md:mt-4 tracking-wider text-gray-200 leading-[1.7rem] mb-3 md:mb-5"
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              <a href="mailto:danuhardja2@gmail.com?subject=Hello&body=Hello%20Akbar">
                danuhardja2@gmail.com
              </a>
            </motion.p>

            {/* social media icons */}
            <div className="flex justify-center items-center space-x-4">
              <motion.a
                href="https://wa.me/6285607720056"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="theme-social-link glass-cv-button flex justify-center items-center theme-glass-control w-12 h-12 md:w-14 md:h-14 rounded-full transition-all ease-in-out duration-300"
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ y: { delay: 0.1 }, opacity: { delay: 0.2 } }}
              >
                <FontAwesomeIcon icon={faWhatsapp} className="text-3xl" />
              </motion.a>

              <motion.a
                href="https://www.instagram.com/danhrdja_?hvrq=MWgwY2hzM283ejVjOA=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                className="theme-social-link glass-cv-button flex justify-center items-center theme-glass-control w-12 h-12 md:w-14 md:h-14 rounded-full transition-all ease-in-out duration-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ y: { delay: 0.2 }, opacity: { delay: 0.3 } }}
              >
                <FontAwesomeIcon icon={faInstagram} className="text-3xl" />
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/akbardanu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="theme-social-link glass-cv-button flex justify-center items-center theme-glass-control w-12 h-12 md:w-14 md:h-14 rounded-full transition-all ease-in-out duration-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ y: { delay: 0.3 }, opacity: { delay: 0.4 } }}
              >
                <FontAwesomeIcon icon={faLinkedin} className="text-3xl" />
              </motion.a>
            </div>
          </div>
        </div>
      </Section>

      <ScrollIndicator />
    </FullPageWrapper>
  );
};

export default MyPage;
