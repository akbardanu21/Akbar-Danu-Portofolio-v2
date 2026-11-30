"use client";

import { motion } from "framer-motion";
import Hr from "@/components/Hr";

export default function CreativeMedia() {
	return (
		<section className="mt-10 flex flex-col justify-start items-center w-full pl-10 md:pl-32 mb-20">
			<div className="flex justify-center items-center flex-col my-5 self-start">
				<Hr variant="long" />
				<h1 className="text-3xl font-bold mt-3 text-white">
					Creative & Media
				</h1>
			</div>

			<div className="container mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-10">
				<motion.div
					initial={{ opacity: 0, x: -100 }}
					whileInView={{ opacity: 1, x: 0 }}
					transition={{ type: "spring" }}
					className="text-gray-300">
					<h2 className="text-2xl font-bold text-purple-200 mb-4">
						Photography
					</h2>
					<p className="text-lg text-justify leading-relaxed">
						Memiliki ketertarikan dan kemampuan dalam fotografi,
						mulai dari memahami komposisi, pencahayaan,
						perspektif, hingga mengabadikan momen melalui sudut
						pandang visual yang kreatif, serta mengolah hasil
						foto untuk menghasilkan visual yang lebih menarik
						dan berkarakter.
					</p>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, x: 100 }}
					whileInView={{ opacity: 1, x: 0 }}
					transition={{ type: "spring" }}
					className="text-gray-300">
					<h2 className="text-2xl font-bold text-purple-200 mb-4">
						Videography
					</h2>
					<p className="text-lg text-justify leading-relaxed">
						Memiliki kemampuan dalam videografi, mencakup
						pengambilan gambar, komposisi visual, pencahayaan,
						serta penyuntingan video, dengan fokus pada
						penyampaian cerita melalui visual yang dinamis,
						detail, dan sinematik.
					</p>
				</motion.div>
			</div>
		</section>
	);
}
