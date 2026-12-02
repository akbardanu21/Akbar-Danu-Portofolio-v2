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

function ClockIcon() {
	return (
		<motion.svg
			viewBox="0 0 48 48"
			className="h-9 w-9 shrink-0 text-purple-300 md:h-11 md:w-11"
			animate={{ rotate: 360 }}
			transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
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

function StickyStoryPanel({ experience }) {
	const year = experience.startDate.split(" ")[1];
	const dateLabel = `${experience.startDate} — ${experience.endDate}`;

	return (
		<aside className="relative order-1 lg:col-start-2 lg:row-start-1 lg:row-span-1 lg:order-2 lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:self-start">
			<div className="w-full py-12 lg:py-10">
				<p className="mb-4 text-xs font-medium uppercase tracking-[0.38em] text-purple-300/75 md:text-sm">
					Professional Experience
				</p>

				<h2 className="mb-8 max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl lg:mb-12 lg:text-6xl">
					Let&apos;s go back in time.
				</h2>

				<div className="mb-7">
					<YearDisplay year={year} />
				</div>

				<div className="flex min-h-12 items-center justify-between gap-5">
					<div className="min-w-0">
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
