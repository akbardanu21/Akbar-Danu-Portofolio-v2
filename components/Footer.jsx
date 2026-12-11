"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowAltCircleRight } from "@fortawesome/free-regular-svg-icons";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

export default function Footer({
	href = "/#contact",
	smallText = "Want something like this?",
	largeText = "Get In Touch",
}) {
	const { t } = useLanguage();
	const [hideBackToTop, setHideBackToTop] = useState(false);

	useEffect(() => {
		let previousScrollY = window.scrollY;

		const handleScroll = () => {
			const currentScrollY = window.scrollY;
			const scrollDifference = currentScrollY - previousScrollY;

			if (scrollDifference < -2) {
				setHideBackToTop(true);
			} else if (scrollDifference > 2) {
				setHideBackToTop(false);
			}

			previousScrollY = currentScrollY;
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<div className="flex justify-center items-center flex-col mt-5 overflow-hidden">
			<div className="flex justify-center items-center flex-col mt-5 self-center min-h-[50vh] border-b-2 min-w-[80vw]">
				<Link href={href}>
					<motion.h2
						className="text-[clamp(0.95rem,4.6vw,1.25rem)] md:text-xl font-medium mt-3 px-2 text-center text-gray-400 hover:underline whitespace-normal md:whitespace-nowrap leading-tight md:leading-none md:tracking-[0.5rem]"
						initial={{
							opacity: 0,
							x: -100,
						}}
						whileInView={{
							opacity: 1,
							x: 0,
						}}
						transition={{
							delay: 0.2,
						}}
					>
						{t(smallText)}
					</motion.h2>

					<motion.h1
						className="text-[clamp(1.65rem,8vw,2.15rem)] md:text-7xl font-medium mt-3 hover:underline whitespace-nowrap leading-none"
						initial={{
							opacity: 0,
							x: 100,
						}}
						whileInView={{
							opacity: 1,
							x: 0,
						}}
						transition={{
							delay: 0.5,
						}}
					>
						{t(largeText)}{" "}
						<FontAwesomeIcon
							icon={faArrowAltCircleRight}
							className="text-[0.9em] md:text-5xl ml-1 md:ml-2"
						/>
					</motion.h1>
				</Link>

				<div className="mt-auto mb-4 w-full self-end flex justify-end pr-6 md:pr-10">
					<button
						type="button"
						aria-label={t("Back to top")}
						title={t("Back to top")}
						aria-hidden={hideBackToTop}
						tabIndex={hideBackToTop ? -1 : 0}
						onClick={() => {
							const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
							window.scrollTo({
								top: 0,
								behavior: prefersReducedMotion ? "auto" : "smooth",
							});
						}}
						className={`theme-glass-control theme-back-to-top inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-[0.16em] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${hideBackToTop ? "pointer-events-none invisible translate-y-2 opacity-0" : "visible translate-y-0 opacity-100"}`}
					>
						<span>BACK TO TOP</span>
						<FontAwesomeIcon icon={faArrowUp} aria-hidden="true" className="text-sm" />
					</button>
				</div>
			</div>

			<footer className="flex justify-center items-center flex-col my-5 self-start]">
				<p className="text-gray-800 text-sm">
					&copy;{new Date().getFullYear()} -{" "}
					<span className="text-gray-700 text-lg">Akbar Danu</span>
				</p>
			</footer>
		</div>
	);
}
