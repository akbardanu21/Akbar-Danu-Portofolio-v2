"use client";

import { motion } from "framer-motion";
import Hr from "@/components/Hr";

const experiences = [
	{
		software: "Adobe Photoshop",
		logo: "https://api.iconify.design/logos/adobe-photoshop.svg",
		position: "Editor",
		company: "PT Faunafella Indonesia",
	},
	{
		software: "Adobe Illustrator",
		logo: "https://api.iconify.design/logos/adobe-illustrator.svg",
		position: "Editor",
		company: "Wachsen Indonesia",
	},
	{
		software: "Adobe After Effects",
		logo: "https://api.iconify.design/logos/adobe-after-effects.svg",
		position: "Editor",
		company: "Always Strike",
	},
	{
		software: "CapCut",
		logo: "capcut",
		position: "Editor",
		company: "English Studio",
	},
	{
		software: "Canva x Affinity",
		logo: "affinity",
		position: "Editor",
		company: "Daily Creative",
	},
];

function EditingLogo({ item }) {
	if (item.logo === "capcut") {
		return (
			<svg
				viewBox="0 0 25 24"
				className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem] md:h-20 md:w-20"
				role="img"
				aria-label="CapCut logo"
				fill="#ffffff"
				fillRule="evenodd">
				<path d="M24.189 6.442V2.671l-4.535 2.383V4.91c.002-1.505-1.078-2.411-2.638-2.411H2.64C.993 2.5 0 3.407 0 4.91V8.72L6.354 12 0 15.316v3.8C0 20.595 1 21.5 2.64 21.5h14.373c1.56 0 2.639-.907 2.639-2.382v-.197l4.536 2.409v-3.828L13.64 12 24.19 6.443zM9.982 13.873l7.797 4.083H2.157l7.825-4.083zm7.741-7.828l-7.742 4.057-7.825-4.057h15.567z" />
			</svg>
		);
	}

	if (item.logo === "affinity") {
		return (
			<svg
				viewBox="0 0 64 64"
				className="h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem] md:h-20 md:w-20"
				role="img"
				aria-label="Affinity logo">
				<rect width="64" height="64" rx="13" fill="#A7F175" />
				<text
					x="31"
					y="49"
					textAnchor="middle"
					fontFamily="Georgia, serif"
					fontSize="54"
					fontWeight="600"
					letterSpacing="-5"
					fill="#211D1D">
					a
				</text>
			</svg>
		);
	}

	return (
		<img
			src={item.logo}
			alt={`${item.software} logo`}
			loading="lazy"
			className="h-16 w-16 object-contain sm:h-[4.5rem] sm:w-[4.5rem] md:h-20 md:w-20"
		/>
	);
}

export default function EditingExperience() {
	return (
		<section className="mt-10 mb-20 flex w-full flex-col items-center justify-start pl-4 sm:pl-6 md:pl-32">
			<div className="my-5 flex flex-col items-center justify-center self-start">
				<Hr variant="long" />
				<h1 className="mt-3 text-2xl font-bold text-white sm:text-[1.7rem] md:text-3xl">
					Editing Experience
				</h1>
			</div>

			<div className="container mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 px-3 sm:px-5 md:gap-5 md:px-10">
				{experiences.map((item, index) => (
					<motion.div
						key={item.software}
						initial={{ opacity: 0, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ delay: index * 0.15, type: "spring" }}
						className="theme-purple-card flex min-h-28 items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:min-h-32 sm:gap-6 sm:p-5 md:min-h-36 md:gap-7 md:p-6">
						<div className="flex w-16 shrink-0 items-center justify-center sm:w-[4.5rem] md:w-20">
							<EditingLogo item={item} />
						</div>
						<div className="min-w-0 flex-1">
							<h2 className="break-words text-lg font-bold leading-snug text-purple-200 sm:text-xl md:text-2xl">
								{item.software}
							</h2>
							<p className="mt-2 text-sm leading-relaxed text-gray-300 sm:text-base">
								{item.position} — {item.company}
							</p>
						</div>
					</motion.div>
				))}
			</div>
		</section>
	);
}
