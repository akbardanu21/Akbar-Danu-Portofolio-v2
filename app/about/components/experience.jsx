						<p className="mb-1 text-[10px] font-medium uppercase tracking-[0.3em] text-purple-300/65 md:text-xs">
							Timeline date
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
					<ClockIcon />
				</div>

				<div className="mt-5 h-px w-full bg-gradient-to-r from-purple-400/90 via-purple-400/35 to-transparent" />
				<p className="mt-5 text-xs uppercase tracking-[0.28em] text-gray-500">
					A journey through my experience
				</p>
			</div>
		</aside>
	);
}

function TimelineCard({ experience, index, setActiveIndex }) {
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
						? "scale-110 border-purple-200 bg-purple-400 shadow-[0_0_22px_rgba(192,132,252,0.8)]"
						: "border-purple-400/70 bg-[#100b19]"
				}`}
				aria-hidden="true"
			/>

			<div
				className={`rounded-2xl border p-5 backdrop-blur-md transition-all duration-500 md:p-7 ${
					isInCenter
						? "border-purple-400/45 bg-purple-950/70 shadow-[0_12px_50px_rgba(88,28,135,0.18)]"
						: "border-purple-400/20 bg-purple-950/40"
				}`}
			>
				<div className="mb-5 flex flex-wrap items-center justify-between gap-3">
					<span className="text-xs font-medium uppercase tracking-[0.2em] text-purple-200">
						{experience.startDate} — {experience.endDate}
					</span>
					<span className="rounded-full border border-purple-400/30 bg-purple-800/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-purple-100 md:text-xs">
						{experience.type}
					</span>
				</div>

				<p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-purple-300/65 md:text-xs">
					Experience {String(index + 1).padStart(2, "0")} / {String(orderedExperiences.length).padStart(2, "0")}
				</p>

				<h3 className="mb-2 break-words text-2xl font-bold leading-tight text-white md:text-3xl">
					{experience.company}
				</h3>
				<p className="mb-3 text-base font-semibold leading-snug text-purple-200 md:text-lg">
					{experience.position}
				</p>
				<p className="mb-5 text-xs leading-relaxed text-gray-400 md:text-sm">
					{experience.location}
				</p>
				<p className="mb-6 text-sm leading-relaxed text-gray-300 md:text-base">
					{experience.description}
				</p>

				<div className="flex flex-wrap gap-2">
					{experience.skills.map((skill) => (
						<span
							key={skill}
							className="rounded-full border border-purple-400/25 bg-purple-800/35 px-3 py-1.5 text-xs font-medium text-purple-100 transition-colors duration-300 hover:border-purple-300/50 hover:bg-purple-700/60 md:text-sm"
						>
							{skill}
						</span>
					))}
				</div>
			</div>
		</motion.article>
	);
}

export default function Experience() {
	const [activeIndex, setActiveIndex] = useState(0);
	const activeExperience = orderedExperiences[activeIndex] || orderedExperiences[0];

	return (
		<section className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 lg:px-10 lg:py-24">
			<div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
				{/* RIGHT: fixed story panel, shown first on small screens */}
				<StickyStoryPanel experience={activeExperience} />

				{/* LEFT: one continuous timeline; every experience card stays in the page */}
				<div className="relative order-2 pb-10 lg:col-start-1 lg:row-start-1 lg:order-1">
					<div
						className="absolute bottom-8 left-[14px] top-2 w-px bg-gradient-to-b from-purple-300/80 via-purple-500/45 to-purple-500/5 md:left-[20px]"
						aria-hidden="true"
					/>

					<div className="flex flex-col gap-9 md:gap-12">
						{orderedExperiences.map((experience, index) => (
							<TimelineCard
								key={experience.id}
