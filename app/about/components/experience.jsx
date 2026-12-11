"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import {
	AnimatePresence,
	motion,
	useInView,
	useScroll,
	useSpring,
	useTransform,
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

function ClockIcon({ rotation }) {
	return (
		<motion.svg
			viewBox="0 0 48 48"
			className="h-9 w-9 shrink-0 text-purple-300 md:h-11 md:w-11"
			style={{ rotate: rotation }}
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

function YearDisplay({ year }) {
	const safeYear = year || "2025";
	const prefix = safeYear.slice(0, -1);
	const lastDigit = safeYear.slice(-1);

	return (
		<div
			className="flex items-center whitespace-nowrap font-bold leading-[0.85] tracking-[-0.09em] text-white"
			aria-label={safeYear}
		>
			<span className="text-[clamp(6rem,12vw,11.5rem)]">{prefix}</span>
			<span className="relative inline-block h-[0.85em] w-[0.57em] overflow-hidden text-[clamp(6rem,12vw,11.5rem)]">
				<AnimatePresence initial={false} mode="popLayout">
					<motion.span
						key={lastDigit}
						className="absolute inset-0 flex items-center justify-center"
						initial={{ y: "100%" }}
						animate={{ y: "0%" }}
						exit={{ y: "-100%" }}
						transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
					>
						{lastDigit}
					</motion.span>
				</AnimatePresence>
			</span>
		</div>
	);
}

function StickyStoryPanel({ experience, clockRotation, linePosition, t }) {
	const year = experience.startDate.split(" ")[1];
	const dateLabel = `${t(experience.startDate)} — ${t(experience.endDate)}`;

	return (
		<aside className="theme-experience-mobile-panel sticky top-16 z-30 isolate order-1 -mx-5 w-[calc(100%+2.5rem)] self-start lg:mx-0 lg:w-full lg:col-start-1 lg:row-start-1 lg:row-span-1 lg:order-1 lg:flex lg:h-screen lg:items-center lg:sticky lg:top-0 lg:self-start">
			<div className="relative z-10 w-full p-5 lg:py-10">
				<p className="mb-4 text-xs font-medium uppercase tracking-[0.38em] text-purple-300/75 md:text-sm">
					{t("Professional Experience")}
				</p>

				<h2 className="mb-3 max-w-xl text-3xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl lg:mb-12 lg:text-6xl">
					{t("Let's go back in time.")}
				</h2>

				<div className="mb-3 lg:mb-7">
					<YearDisplay year={year} />
				</div>

				<div className="flex min-h-12 items-center justify-between gap-5">
					<div className="min-w-0">
						<p className="mb-1 text-[10px] font-medium uppercase tracking-[0.3em] text-purple-300/65 md:text-xs">
							{t("Timeline date")}
						</p>
						<AnimatePresence mode="wait" initial={false}>
							<motion.p
								key={dateLabel}
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{ duration: 0.25 }}
								className="text-sm font-medium uppercase tracking-[0.12em] text-purple-100 md:text-base"
							>
								{dateLabel}
							</motion.p>
						</AnimatePresence>
					</div>
					<ClockIcon rotation={clockRotation} />
				</div>

				<div className="experience-date-track relative mt-5 h-[4px] w-full overflow-hidden rounded-full">
					<motion.div
						className="experience-date-progress absolute inset-0 origin-left rounded-full"
						style={{ scaleX: linePosition }}
						aria-hidden="true"
					/>
				</div>
				<p className="mt-5 text-xs uppercase tracking-[0.28em] text-gray-500">
					{t("A journey through my experience")}
				</p>
			</div>
		</aside>
	);
}

function TimelineCard({ experience, index, setActiveIndex, t }) {
	const cardRef = useRef(null);
	const isInCenter = useInView(cardRef, {
		margin: "-44% 0px -44% 0px",
		amount: "some",
	});

	useEffect(() => {
		if (isInCenter) {
			setActiveIndex(index);
		}
	}, [isInCenter, index, setActiveIndex]);

	return (
		<motion.article
			ref={cardRef}
			initial={{ opacity: 0, y: 28 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.12 }}
			transition={{ duration: 0.65, ease: "easeOut" }}
			className="relative pl-12 md:pl-[4.5rem]"
		>
			<span
				className={`absolute left-[7px] top-8 z-10 h-4 w-4 rounded-full border-2 transition-all duration-500 md:left-[11px] md:top-9 md:h-5 md:w-5 ${
					isInCenter
						? "scale-110 border-purple-200 bg-purple-400 shadow-[0_0_22px_rgba(77,24,33,0.65)]"
						: "border-purple-400/70 bg-[#100b19]"
				}`}
				aria-hidden="true"
			/>

			<div
				className={`theme-purple-card rounded-2xl border p-5 backdrop-blur-md transition-all duration-500 md:p-7 ${
					isInCenter
						? "border-purple-400/45 bg-purple-950/70 shadow-[0_12px_50px_rgba(77,24,33,0.18)]"
						: "border-purple-400/20 bg-purple-950/40"
				}`}
			>
				<div className="mb-5 flex flex-wrap items-center justify-between gap-3">
					<span className="text-xs font-medium uppercase tracking-[0.2em] text-purple-200">
						{t(experience.startDate)} — {t(experience.endDate)}
					</span>
					<span className="theme-experience-chip rounded-full border border-purple-400/30 bg-purple-800/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-purple-100 md:text-xs">
						{t(experience.type)}
					</span>
				</div>

				<p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-purple-300/65 md:text-xs">
					{t("Experience")} {String(index + 1).padStart(2, "0")} / {String(orderedExperiences.length).padStart(2, "0")}
				</p>

				<h3 className="mb-2 break-words text-2xl font-bold leading-tight text-white md:text-3xl">
					{experience.company}
				</h3>
				<p className="mb-3 text-base font-semibold leading-snug text-purple-200 md:text-lg">
					{t(experience.position)}
				</p>
				<p className="mb-5 text-xs leading-relaxed text-gray-400 md:text-sm">
					{t(experience.location)}
				</p>
				<p className="mb-6 text-sm leading-relaxed text-gray-300 md:text-base">
					{t(experience.description)}
				</p>

				<div className="flex flex-wrap gap-2">
					{experience.skills.map((skill) => (
						<span
							key={skill}
							className="theme-experience-chip rounded-full border border-purple-400/25 bg-purple-800/35 px-3 py-1.5 text-xs font-medium text-purple-100 transition-colors duration-300 hover:border-purple-300/50 hover:bg-purple-700/60 md:text-sm"
						>
							{t(skill)}
						</span>
					))}
				</div>
			</div>
		</motion.article>
	);
}

export default function Experience() {
	const { t } = useLanguage();
	const [activeIndex, setActiveIndex] = useState(0);
	const sectionRef = useRef(null);
	const activeExperience = orderedExperiences[activeIndex] || orderedExperiences[0];
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start start", "end end"],
	});
	const smoothProgress = useSpring(scrollYProgress, {
		stiffness: 110,
		damping: 30,
		mass: 0.2,
	});
	const clockRotation = useTransform(smoothProgress, [0, 1], [0, 720]);
	const linePosition = smoothProgress;

	return (
		<section ref={sectionRef} className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 lg:px-10 lg:py-24">
			<div className="relative flex flex-col items-start gap-8 lg:grid lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
				{/* LEFT: sticky story panel */}
				<StickyStoryPanel
					experience={activeExperience}
					clockRotation={clockRotation}
					linePosition={linePosition}
					t={t}
				/>

				{/* RIGHT: scrolling timeline; all experience cards stay visible */}
				<div className="relative order-2 w-full pb-10 lg:col-start-2 lg:row-start-1 lg:row-span-1 lg:order-2">
					<div
						className="experience-timeline-track absolute bottom-8 left-[14px] top-2 w-px rounded-full md:left-[20px]"
						aria-hidden="true"
					/>
					<motion.div
						className="experience-timeline-progress absolute bottom-8 left-[14px] top-2 w-px origin-top rounded-full md:left-[20px]"
						style={{ scaleY: linePosition }}
						aria-hidden="true"
					/>

					<div className="flex flex-col gap-9 md:gap-12">
						{orderedExperiences.map((experience, index) => (
							<TimelineCard
								key={experience.id}
								experience={experience}
								index={index}
								setActiveIndex={setActiveIndex}
								t={t}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
