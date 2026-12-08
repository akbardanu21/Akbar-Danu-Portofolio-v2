"use client";


import Image from "next/image";
import { motion } from "framer-motion";
import Me1 from "@/public/image/me2.webp";
import Me2 from "@/public/image/me7.webp";
import Me3 from "@/public/image/me3.webp";
import Hr from "@/components/Hr";
import Card from "./spotify/card";
import { useLanguage } from "@/components/LanguageProvider";

function Title({ t }) {
	return (
		<div className="mt-10 flex flex-col justify-start items-center w-full pl-10 md:pl-32">
			<div className="flex justify-center items-center flex-col my-5 self-start">
				<Hr variant="long"></Hr>
				<h1 className="text-3xl font-bold mt-3 text-white">{t("Who Am I?")}</h1>
			</div>
		</div>
	);
}

export default function About() {
	const { t } = useLanguage();
	return (
		<>
			<Title t={t} />
			<div className="relative mx-auto container gap-4 px-10 grid grid-cols-1 md:grid-cols-2 mb-10">
				<div className="flex justify-center items-start flex-col mb-5">
					<div className="images relative w-full aspect-[4/5] sm:aspect-square lg:scale-110 xl:scale-125 lg:origin-center">
						{/* foto me3 */}
						<div className="absolute top-[22%] left-[4%] sm:top-[20%] sm:left-[6%] lg:top-[24%] lg:left-[4%] w-[50%] sm:w-[50%] lg:w-[55%] aspect-[4/5] grayscale hover:grayscale-0 transition-all ease duration-300">
							<motion.div
								initial={{ opacity: 0, scale: 0.5, x: 100 }}
								whileInView={{
									opacity: 1,
									scale: 1,
									x: 0,
								}}
								className="relative w-full h-full">
								<Image
									src={Me3}
									alt="Akbar Danu"
									fill
									sizes="(max-width: 768px) 80vw, 40vw"
									className="object-cover"
									placeholder="blur"
								/>
							</motion.div>
						</div>

						{/* foto me7 */}
						<div className="absolute top-[10%] right-[2%] translate-x-[-18%] sm:translate-x-0 sm:top-[8%] sm:right-[4%] lg:top-[8%] lg:right-[3%] w-[36%] sm:w-[36%] lg:w-[38%] aspect-[4/5] grayscale hover:grayscale-0 transition-all ease duration-300">							<motion.div
								initial={{
									opacity: 0,
									scale: 0.5,
									x: -100,
								}}
								whileInView={{
									opacity: 1,
									scale: 1,
									x: 0,
								}}
								transition={{ delay: 0.3 }}
								className="relative w-full h-full">
								<Image
									src={Me2}
									alt="Akbar Danu"
									fill
									sizes="(max-width: 768px) 60vw, 25vw"
									className="object-cover"
									placeholder="blur"
								/>
							</motion.div>
						</div>

						{/* foto me2 */}
						<div className="absolute bottom-[8%] right-[8%] sm:bottom-[8%] sm:right-[10%] lg:bottom-[8%] lg:right-[8%] w-[40%] sm:w-[40%] lg:w-[42%] aspect-[4/5] grayscale hover:grayscale-0 transition-all ease duration-300">
							<motion.div
								initial={{
									opacity: 0,
									scale: 0.5,
									x: -100,
								}}
								whileInView={{
									opacity: 1,
									scale: 1,
									x: 0,
								}}
								transition={{
									delay: 0.5,
								}}
								className="relative w-full h-full">
								<Image
									src={Me1}
									alt="Akbar Danu"
									fill
									sizes="(max-width: 768px) 80vw, 35vw"
									className="object-cover"
									placeholder="blur"
								/>
							</motion.div>
						</div>
					</div>
				</div>

				<motion.div
					className="flex justify-center items-start flex-col mb-5 md:px-10"
					initial={{
						opacity: 0,
						x: 200,
					}}
					whileInView={{
						opacity: 1,
						x: 0,
					}}
					transition={{
						delay: 0.5,
						type: "spring",
					}}>
					<h2 className="text-2xl font-bold tracking-wider mb-3 text-white">
						Akbar Danu
					</h2>

					<p className="text-gray-200 text-justify title text-lg leading-relaxed">
						{t("My professional journey has given me the opportunity to explore a range of fields, from business operations and customer service to production processes and creative design. Through these experiences, I have developed an understanding of work coordination, administrative management, product distribution, customer support, and day-to-day operations.")}

						<br />
						<br />

						{t("In previous roles, I have been involved in managing documentation and schedules, coordinating teams, supporting sales and marketing activities, serving customers, and maintaining product quality. These responsibilities have strengthened my ability to work flexibly, pay attention to detail, and adapt to different workplace needs and environments.")}

						<br />
						<br />

						{t("I am currently pursuing a degree in")}{" "}
						<span className="text-purple-300 font-medium">
							{t("Retail Management at Bojonegoro University")}
						</span>
						{t(". I am interested in the retail business, marketing, inventory management, and business operations. I also work as a")}{" "}
						<span className="text-purple-300 font-medium">
							{t("freelance graphic designer")}
						</span>
						{t(", focusing on visual communication and developing creative ideas through digital design.")}

						<br />
						<br />

						{t("I continue to develop my skills in")}{" "}
						<span className="text-purple-300 font-medium">
							{t("graphic design, digital marketing, sales operations, and business management")}
						</span>
						{t(". By combining my work experience, academic knowledge, and creative skills, I aim to broaden my professional perspective and make meaningful contributions to future projects and business opportunities.")}
					</p>

					<div className="mt-5 w-full md:hidden">
						<div className="aspect-video w-full overflow-hidden rounded-xl border border-purple-400/30 bg-black">
							<iframe
								className="h-full w-full"
								src="https://www.youtube.com/embed/videoseries?list=PLasCo4J0LvvE&playsinline=1&rel=0"
								title="My Soundtrack playlist"
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
								allowFullScreen
								referrerPolicy="strict-origin-when-cross-origin"
							/>
						</div>
					</div>

					<div className="hidden w-full md:block">
						<Card />
					</div>

				</motion.div>
			</div>
		</>
	);
}
