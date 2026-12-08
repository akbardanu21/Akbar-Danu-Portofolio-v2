"use client";

import { motion } from "framer-motion";
import Hr from "@/components/Hr";
import { useLanguage } from "@/components/LanguageProvider";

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
	{
		software: "Visual Studio Code",
		logo: "https://api.iconify.design/logos/visual-studio-code.svg",
		position: "Code Editor",
		company: "Personal Projects",
	},
	{
		software: "PixelLab",
		logo: "https://play-lh.googleusercontent.com/sau_UnfHaOkp1-1SLDxGvM5v-dxjVGMeU7_dWLNGlGnsoIz7vJOdMneEeUaQ1ebehoZNfqK1hH-yTYR7-VX9_bE=w240-h480",
		position: "Graphic Design",
		company: "Daily Creative",
	},
	{
		software: "Picsart",
		logo: "https://dezigma.com/files/seo/picsart-logo.png",
		position: "Tools",
		company: "Daily Creative",
	},
	{
		software: "Alight Motion",
		logo: "https://play-lh.googleusercontent.com/LRjRXaVEtoeHyiFcnMLCHs1ZJV8Q4q70PggflRDAfgOkulzFTbJg65y0drg6Yapo22Xoos_XCbyh7EgycBhQ=w240-h480",
		position: "Motion Graphics",
		company: "Daily Creative",
	},
	{
		software: "Filmora",
		logo: "https://api.iconify.design/simple-icons/wondersharefilmora.svg?color=%23ffffff",
		position: "Vidio Editing",
		company: "Daily Creative",
	},
];

function EditingLogo({ item }) {
	if (item.logo === "capcut") {
		return (
			<svg
				viewBox="0 0 25 24"
				className="h-14 w-14 object-contain sm:h-16 sm:w-16 md:h-20 md:w-20"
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
			<img
				src="https://dezigma.com/files/logos/affinity/icon.svg"
				alt="Affinity logo"
				loading="lazy"
				className="h-14 w-14 object-contain sm:h-16 sm:w-16 md:h-20 md:w-20"
			/>
		);
	}

	return (
		<img
			src={item.logo}
			alt={`${item.software} logo`}
			loading="lazy"
			className="h-14 w-14 object-contain sm:h-16 sm:w-16 md:h-20 md:w-20"
		/>
	);
}

function EditingCardContent({ item, t }) {
	return (
		<>
			<div className="flex w-14 shrink-0 items-center justify-center sm:w-16 md:w-20">
				<EditingLogo item={item} />
			</div>
			<div className="min-w-0 flex-1">
				<h2 className="break-words text-lg font-bold leading-snug text-purple-200 sm:text-lg md:text-xl">
					{item.software}
				</h2>
				<p className="mt-1 text-sm leading-snug text-gray-300 sm:mt-1.5 sm:text-sm md:text-base">
					{t(item.position)} — {t(item.company)}
				</p>
			</div>
		</>
	);
}

export default function EditingExperience() {
	const { t } = useLanguage();
	return (
		<section className="mt-10 mb-20 flex w-full flex-col items-center justify-start pl-4 sm:pl-6 md:pl-32">
			<div className="my-5 flex flex-col items-center justify-center self-start">
				<Hr variant="long" />
				<h1 className="mt-3 text-2xl font-bold text-white sm:text-[1.7rem] md:text-3xl">
					{t("Editing Experience")}
				</h1>
			</div>

			<div className="container mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 px-3 sm:px-5 md:grid-cols-2 md:gap-5 md:px-10">
				{experiences.map((item, index) => (
					<motion.div
						key={`${item.software}-desktop`}
						initial={{
							opacity: 0,
							x: index % 2 === 0 ? -100 : 100,
						}}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ type: "spring" }}
						className="theme-purple-card hidden w-full min-h-[5.5rem] items-center gap-2 rounded-lg border border-white/10 bg-white/5 p-2.5 backdrop-blur-sm sm:min-h-28 sm:gap-3 sm:p-4 md:flex md:min-h-36 md:gap-4 md:p-5">
						<EditingCardContent item={item} t={t} />
					</motion.div>
				))}

				{experiences.map((item, index) => (
					<motion.div
						key={`${item.software}-mobile`}
						initial={{ opacity: 0, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ delay: index * 0.15, type: "spring" }}
						className="theme-purple-card flex w-[90%] min-h-[5.5rem] items-center gap-2 rounded-lg border border-white/10 bg-white/5 p-2.5 backdrop-blur-sm sm:w-full sm:min-h-28 sm:gap-3 sm:p-4 md:hidden">
						<EditingCardContent item={item} t={t} />
					</motion.div>
				))}
			</div>
		</section>
	);
}
