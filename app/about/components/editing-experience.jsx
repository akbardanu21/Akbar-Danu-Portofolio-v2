"use client";

import { motion } from "framer-motion";
import Hr from "@/components/Hr";

const experiences = [
	{
		software: "Adobe Photoshop",
		position: "Editor",
		company: "PT Faunafella Indonesia",
	},
	{
		software: "Adobe Illustrator",
		position: "Editor",
		company: "Wachsen Indonesia",
	},
	{
		software: "Adobe After Effects",
		position: "Editor",
		company: "Always Strike",
	},
	{
		software: "CapCut",
		position: "Editor",
		company: "English Studio",
	},
	{
		software: "Canva x Affinity",
		position: "Editor",
		company: "Daily Creative",
	},
];

export default function EditingExperience() {
	return (
		<section className="mt-10 flex flex-col justify-start items-center w-full pl-10 md:pl-32 mb-20">
			<div className="flex justify-center items-center flex-col my-5 self-start">
				<Hr variant="long" />
				<h1 className="text-3xl font-bold mt-3 text-white">
					Editing Experience
				</h1>
			</div>

			<div className="container mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
				{experiences.map((item, index) => (
					<motion.div
						key={index}
						initial={{ opacity: 0, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ delay: index * 0.15, type: "spring" }}
						className="theme-purple-card border border-white/10 bg-white/5 backdrop-blur-sm p-6 rounded-lg">
						<h2 className="text-xl font-bold text-purple-200">
							{item.software}
						</h2>
						<p className="text-gray-300 mt-2">
							{item.position} — {item.company}
						</p>
					</motion.div>
				))}
			</div>
		</section>
	);
}
