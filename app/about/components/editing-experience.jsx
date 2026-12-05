"use client";

import { motion } from "framer-motion";
import Hr from "@/components/Hr";

const experiences = [
	{
		software: "Adobe Photoshop",
		logos: [
			{
				src: "https://api.iconify.design/logos/adobe-photoshop.svg",
				alt: "Adobe Photoshop logo",
			},
		],
		position: "Editor",
		company: "PT Faunafella Indonesia",
	},
	{
		software: "Adobe Illustrator",
		logos: [
			{
				src: "https://api.iconify.design/logos/adobe-illustrator.svg",
				alt: "Adobe Illustrator logo",
			},
		],
		position: "Editor",
		company: "Wachsen Indonesia",
	},
	{
		software: "Adobe After Effects",
		logos: [
			{
				src: "https://api.iconify.design/logos/adobe-after-effects.svg",
				alt: "Adobe After Effects logo",
			},
		],
		position: "Editor",
		company: "Always Strike",
	},
	{
		software: "CapCut",
		logos: [
			{
				src: "https://api.iconify.design/thesvg/capcut.svg",
				alt: "CapCut logo",
			},
			},
		],
		position: "Editor",
		company: "English Studio",
	},
	{
		software: "Canva x Affinity",
		logos: [
			{
				src: "https://api.iconify.design/simple-icons/canva.svg",
				alt: "Canva logo",
			},
			{
				src: "https://api.iconify.design/streamline-logos/affinity-logo.svg",
				alt: "Affinity logo",
			},
		],
		position: "Editor",
		company: "Daily Creative",
	},
];

export default function EditingExperience() {
	return (
		<section className="mt-10 flex w-full flex-col items-center justify-start mb-20 pl-4 sm:pl-6 md:pl-32">
			<div className="my-5 flex flex-col items-center justify-center self-start">
				<Hr variant="long" />
				<h1 className="mt-3 text-2xl font-bold text-white sm:text-[1.7rem] md:text-3xl">
					Editing Experience
				</h1>
			</div>

			<div className="container mx-auto grid w-full grid-cols-1 gap-4 px-3 sm:px-5 md:grid-cols-2 md:gap-6 md:px-10">
				{experiences.map((item, index) => (
					<motion.div
						key={item.software}
						initial={{ opacity: 0, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ delay: index * 0.15, type: "spring" }}
						className="theme-purple-card rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:p-5 md:p-6">
						<div className="flex min-w-0 items-center gap-3">
							<div className="flex shrink-0 items-center gap-1.5">
								{item.logos.map((logo) => (
									<img
										key={logo.alt}
										src={logo.src}
										alt={logo.alt}
										loading="lazy"
										className="h-9 w-9 object-contain sm:h-10 sm:w-10 md:h-11 md:w-11"
									/>
								))}
							</div>
							<h2 className="min-w-0 break-words text-base font-bold leading-snug text-purple-200 sm:text-lg md:text-xl">
								{item.software}
							</h2>
						</div>
						<p className="mt-2 text-xs leading-relaxed text-gray-300 sm:text-sm md:text-base">
							{item.position} — {item.company}
						</p>
					</motion.div>
				))}
			</div>
		</section>
	);
}
