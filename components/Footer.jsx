"use client";


"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowAltCircleRight } from "@fortawesome/free-regular-svg-icons";

export default function Footer({
	href = "/#contact",
	smallText = "Want something like this?",
	largeText = "Get In Touch",
}) {
	const { t } = useLanguage();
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
