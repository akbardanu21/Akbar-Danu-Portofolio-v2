"use client";

import { motion } from "framer-motion";
import Hr from "@/components/Hr";
import { useLanguage } from "@/components/LanguageProvider";

export default function CreativeMedia() {
	const { t } = useLanguage();
	return (
		<section className="mt-10 mb-20 flex flex-col justify-start items-center w-full pl-10 md:pl-32">
			<div className="flex justify-center items-center flex-col my-5 self-start">
				<Hr variant="long" />
				<h1 className="text-3xl font-bold mt-3 text-white">
					{t("Creative & Media")}
				</h1>
			</div>

			<div className="container mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-10">
				<motion.div
					initial={{ opacity: 0, x: -100 }}
					whileInView={{ opacity: 1, x: 0 }}
					transition={{ type: "spring" }}
					className="text-gray-300">
					<h2 className="text-2xl font-bold text-purple-200 mb-4">
						{t("Photography")}
					</h2>
					<p className="text-lg text-justify leading-relaxed">
						{t("I have a strong interest in photography, with skills ranging from composition, lighting, and perspective to capturing moments through a creative visual approach. I also edit photographs to create compelling, distinctive imagery.")}
					</p>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, x: 100 }}
					whileInView={{ opacity: 1, x: 0 }}
					transition={{ type: "spring" }}
					className="text-gray-300">
					<h2 className="text-2xl font-bold text-purple-200 mb-4">
						{t("Videography")}
					</h2>
					<p className="text-lg text-justify leading-relaxed">
						{t("I have experience in videography, including camera work, visual composition, lighting, and video editing, with a focus on storytelling through dynamic, detailed, and cinematic visuals.")}
					</p>
				</motion.div>
			</div>
		</section>
	);
}
