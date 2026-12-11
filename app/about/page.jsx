
"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Button from "@/components/Button";
import Image from "next/image";
import FixedButton from "@/components/FixedButton";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import Quote from "./components/quote/quote.jsx";
import Skills from "./components/skills/skills.jsx";
import CreativeMedia from "./components/creative-media.jsx";
import EditingExperience from "./components/editing-experience.jsx";
import Experience from "./components/experience.jsx";
import Education from "./components/education.jsx";

// images
import Hero from "@/public/image/me1.webp";

import Hr from "@/components/Hr";
import About from "./components/about/about.jsx";
import { useLanguage } from "@/components/LanguageProvider";

export default function Page() {
	const { t } = useLanguage();
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<>
			<FixedButton href="/#about">
				<FontAwesomeIcon icon={faChevronLeft} className="text-white" />
			</FixedButton>
			<main className="overflow-x-clip">
				<div className="relative h-screen gap-4 p-10 flex justify-center items-center flex-col mb-10 overflow-hidden">
					{/* hero */}
					<div className="z-0 mb-48 md:mb-0 md:absolute top-1/4 md:right-[10%] md:-translate-y-16">
						<motion.div
							initial={{ scale: 1 }}
							animate={{ scale: 1.6 }}
							transition={{ ease: "circOut", duration: 1 }}
							className="relative bg-slate-300 rounded-sm h-[400px] md:h-[600px] w-[80vw] md:w-[30vw] grayscale hover:grayscale-0">
							<Image
								src={Hero}
								alt="Akbar Danu"
								fill
								sizes="(max-width: 768px) 80vw, 30vw"
								className="object-cover"
								placeholder="blur"
							/>
						</motion.div>
					</div>
					<div className="mobile-hero-copy z-10 w-full absolute md:w-auto md:left-[10%] top-[60%] md:top-1/3 col-span-2 flex flex-col justify-center items-start md:items-start text-start px-10 pt-4 md:pt-0">
						<h1 className="text-white text-5xl md:text-8xl font-bold">
							{t("About Me")}
						</h1>
						<div className="about-hero-divider">
							<Hr />
						</div>
						<p className="title text-xl mt-4 tracking-wider text-gray-200 leading-[1.7rem] mb-5">
							{t("A brief introduction to my professional journey.")}
						</p>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.5, ease: "circOut" }}
							onClick={() => {
								window.scrollTo({
									top: 1000,
									behavior: "smooth",
								});
							}}
							className="mb-3">
							<Button variation="primary" className="about-scroll-button">{t("Scroll Down")}</Button>
						</motion.div>
					</div>
				</div>
				{/* end hero */}

				{/* about */}
				<About />
				{/* end about */}

				{/* skills */}
				<Skills />
				{/* end skills */}

				{/* creative media */}
				<CreativeMedia />
				{/* end creative media */}

				{/* editing experience */}
				<EditingExperience />
				{/* end editing experience */}

				{/* professional experience */}
				<Experience />
				{/* end professional experience */}

				{/* Education */}
				<Education />
				{/* end Education */}

				{/* Quote */}
				<Quote />
				{/* end Quote */}
			</main>
		</>
	);
}
