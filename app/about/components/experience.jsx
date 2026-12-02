
"use client";

import { useRef, useState } from "react";
import Hr from "@/components/Hr";
import {
	motion,
	AnimatePresence,
	useScroll,
	useMotionValueEvent,
} from "framer-motion";

const experiences = [
	{
		id: 1,
		startDate: "Jun 2025",
		endDate: "Present",
		company: "Badan Gizi Nasional",
		position: "Personal Assistant",
		type: "Freelance",
		location: "East Java, Indonesia · Hybrid",
		description:
			"Support administrative and operational activities for the Free Nutritious Meals (MBG) program, including schedule coordination, documentation, operational reporting, and team communication.",
		skills: [
			"Administrative Support",
			"Time Management",
			"Problem Solving",
			"Team Coordination",
		],
	},
	{
		id: 2,
		startDate: "Dec 2023",
		endDate: "Present",
		company: "PT. NVIDIA PRATAMA KHATULISTIWA",
		position: "Distributor / Sales – Non-Subsidized Fertilizer",
		type: "Freelance",
		location: "Bojonegoro, East Java, Indonesia · Remote",
		description:
			"Handle sales and distribution activities for non-subsidized fertilizer products, supported by product knowledge, customer communication, sales negotiation, and coordination of distribution needs.",
		skills: [
			"Sales & Marketing",
			"Sales Negotiation",
			"Product Knowledge",
			"Agricultural Products",
		],
	},
	{
		id: 3,
		startDate: "Nov 2024",
		endDate: "Feb 2025",
		company: "PT Emados Kebab Indonesia",
		position: "Waiter",
		type: "Part-time",
		location: "Bojonegoro, East Java, Indonesia · On-site",
		description:
			"Supported daily food and beverage operations at the outlet, including food preparation, customer service, and maintaining smooth service activities.",
		skills: [
			"Food & Beverage Operations",
			"Food Preparation",
			"Customer Service",
			"Teamwork",
		],
	},
	{
		id: 4,
		startDate: "Apr 2023",
		endDate: "Sep 2023",
		company: "Cafe Bell Polda Jatim",
		position: "Cook Helper / Service Crew",
		type: "Full-time",
		location: "Gayungan, Surabaya, East Java, Indonesia · On-site",
		description:
			"Assisted kitchen and customer service operations, including food preparation, food service sanitation, and teamwork during daily activities.",
		skills: [
			"Food Service Sanitation",
			"Customer Service",
			"Food Preparation",
			"Teamwork",
		],
	},
	{
		id: 5,
		startDate: "Sep 2022",
		endDate: "Feb 2023",
		company: "Pabrik Skincare Gresik",
		position: "Factory Worker",
		type: "Full-time",
		location: "Kedamean, Gresik, East Java, Indonesia · On-site",
		description:
			"Supported skincare manufacturing and product packaging activities while maintaining workplace discipline, accuracy, and coordination with team members.",
		skills: [
			"Manufacturing Operations",
			"Product Packaging",
			"Workplace Teamwork",
			"Work Discipline",
			"Attention to Detail",
		],
	},
];

const monthOrder = {
	Jan: 1,
	Feb: 2,
	Mar: 3,
	Apr: 4,
	May: 5,
	Jun: 6,
	Jul: 7,
	Aug: 8,
	Sep: 9,
	Oct: 10,
	Nov: 11,
	Dec: 12,
};

const orderedExperiences = [...experiences].sort((a, b) => {
	const getDateValue = (date) => {
		const [month, year] = date.split(" ");
		return Number(year) * 12 + monthOrder[month];
	};

	return getDateValue(b.startDate) - getDateValue(a.startDate);
});

function Title() {
	return (
		<div className="mt-16 flex flex-col justify-start items-center w-full pl-10 md:pl-32">
			<div className="flex justify-center items-start flex-col my-5 self-start">
				<Hr variant="long" />

				<motion.h1
					className="text-3xl font-bold mt-3 text-white"
					initial={{ opacity: 0, x: -200 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true }}
					transition={{ delay: 0.3, type: "spring" }}
				>
					Professional Experience
				</motion.h1>

				<motion.p
					className="text-sm md:text-base text-purple-300 mt-3 tracking-wide"
					initial={{ opacity: 0, y: 15 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ delay: 0.5, duration: 0.5 }}
				>
					Let&apos;s go back in time
				</motion.p>
			</div>
		</div>
	);
}

function YearDisplay({ year }) {
	return (
		<div className="relative flex flex-col justify-center">
			<p className="text-xs uppercase tracking-[0.4em] text-purple-300/70 mb-4">
				Experience timeline
			</p>

			<AnimatePresence mode="wait">
				<motion.h2
					key={year}
					initial={{ opacity: 0, y: 35, filter: "blur(8px)" }}
					animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
					exit={{ opacity: 0, y: -35, filter: "blur(8px)" }}
					transition={{ duration: 0.45, ease: "easeInOut" }}
					className="font-bold text-white leading-none tracking-tighter text-[clamp(5rem,11vw,11rem)]"
				>
					{year}
				</motion.h2>
			</AnimatePresence>

			<div className="mt-7 flex items-center gap-3">
				<div className="h-[2px] w-16 bg-purple-500" />
				<span className="text-xs tracking-[0.25em] uppercase text-gray-400">
					My journey
				</span>
			</div>
		</div>
	);
}

function ClockIcon() {
	return (
		<motion.svg
			viewBox="0 0 48 48"
			className="w-9 h-9 text-purple-300 shrink-0"
			animate={{ rotate: 360 }}
			transition={{
				duration: 12,
				repeat: Infinity,
				ease: "linear",
			}}
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			aria-hidden="true"
		>
			<circle cx="24" cy="24" r="19" />
			<circle cx="24" cy="24" r="2" fill="currentColor" />
			<path d="M24 12V24L33 29" strokeLinecap="round" />
			<path d="M24 3V7M45 24H41M24 45V41M3 24H7" />
		</motion.svg>
	);
}

function ExperiencePanel({ experience, index }) {
	return (
		<motion.div
			key={experience.id}
			initial={{ opacity: 0, y: 35, filter: "blur(8px)" }}
			animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
			exit={{ opacity: 0, y: -25, filter: "blur(8px)" }}
			transition={{ duration: 0.5, ease: "easeInOut" }}
			className="w-full"
		>
			<div className="bg-purple-950/60 backdrop-blur-md border border-purple-400/20 rounded-2xl p-5 md:p-8 shadow-lg hover:shadow-purple-900/40 hover:border-purple-400/40 transition-all duration-300">
				{/* Date and clock */}
				<div className="flex items-center justify-between gap-4 mb-5">
					<div className="flex flex-col gap-2 min-w-0">
						<span className="text-xs md:text-sm uppercase tracking-[0.18em] text-purple-200">
							{experience.startDate} — {experience.endDate}
						</span>

						<div className="h-[1px] w-full bg-purple-400/40" />
					</div>

					<ClockIcon />
				</div>

				{/* Experience number */}
				<div className="flex items-center justify-between mb-5">
					<span className="text-xs tracking-[0.25em] uppercase text-purple-300/70">
						Work Experience
					</span>

					<span className="text-sm font-medium text-purple-200 tabular-nums">
						{String(index + 1).padStart(2, "0")} /{" "}
						{String(orderedExperiences.length).padStart(2, "0")}
					</span>
				</div>

				{/* Company */}
				<h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3 break-words">
					{experience.company}
				</h2>

				{/* Position */}
				<h3 className="text-lg md:text-xl font-semibold text-purple-200 mb-3">
					{experience.position}
				</h3>

				{/* Type and location */}
				<div className="flex flex-wrap items-center gap-2 mb-5">
					<span className="text-xs md:text-sm text-purple-100 bg-purple-800/50 border border-purple-400/30 px-3 py-1 rounded-full">
						{experience.type}
					</span>

					<span className="text-xs md:text-sm text-gray-400">
						{experience.location}
					</span>
				</div>

				{/* Description */}
				<p className="text-sm md:text-base text-gray-300 leading-relaxed mb-6">
					{experience.description}
				</p>

				{/* Skills */}
				<div className="flex flex-wrap gap-2">
					{experience.skills.map((skill, idx) => (
						<span
							key={idx}
							className="bg-purple-800/50 hover:bg-purple-700/70 border border-purple-400/30 text-purple-100 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 backdrop-blur-sm hover:scale-105"
						>
							{skill}
						</span>
					))}
				</div>
			</div>
		</motion.div>
	);
}

export default function Experience() {
	const scrollAreaRef = useRef(null);
	const [activeIndex, setActiveIndex] = useState(0);

	const { scrollYProgress } = useScroll({
		target: scrollAreaRef,
		offset: ["start start", "end end"],
	});

	useMotionValueEvent(scrollYProgress, "change", (latest) => {
		const nextIndex = Math.round(
			latest * (orderedExperiences.length - 1)
		);

		setActiveIndex(
			Math.max(0, Math.min(nextIndex, orderedExperiences.length - 1))
		);
	});

	const activeExperience = orderedExperiences[activeIndex];
	const activeYear = activeExperience.startDate.split(" ")[1];

	return (
		<>
			<Title />

			<div className="mx-auto container px-6">
				<div
					ref={scrollAreaRef}
					className="relative grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-10"
				>
					{/* LEFT - STICKY YEAR */}
					<div className="hidden md:block relative">
						<div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
							<div className="w-full">
								<YearDisplay year={activeYear} />
							</div>
						</div>
					</div>

					{/* RIGHT - STICKY EXPERIENCE CONTENT */}
					<div className="relative min-w-0">
						<div className="sticky top-0 z-20 h-screen flex items-center py-6 md:py-10">
							<div className="w-full">
								{/* Mobile year display */}
								<div className="md:hidden mb-5">
									<YearDisplay year={activeYear} />
								</div>

								<AnimatePresence mode="wait">
									<ExperiencePanel
										key={activeExperience.id}
										experience={activeExperience}
										index={activeIndex}
									/>
								</AnimatePresence>
							</div>
						</div>

						{/* SCROLL TRIGGERS */}
						<div className="relative -mt-[100vh]">
							{orderedExperiences.map((experience) => (
								<div
									key={experience.id}
									className="h-screen w-full pointer-events-none"
									aria-hidden="true"
								/>
							))}
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
