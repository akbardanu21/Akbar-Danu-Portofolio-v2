"use client";


import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faMedal,
	faGraduationCap,
	faAward,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import Me4 from "@/public/image/me4.webp";
import Me5 from "@/public/image/me5.webp";
import Me6 from "@/public/image/me6.webp";
import { useLanguage } from "@/components/LanguageProvider";

function Wrapper({ children }) {
	return (
		<div className="mx-auto container gap-10 p-10 grid grid-cols-1 my-10">
			<motion.div
				className="flex justify-center items-start flex-col mb-5"
				initial={{ opacity: 0, y: 50 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{
					delay: 0.3,
					duration: 0.8,
					type: "spring",
					stiffness: 100,
				}}
			>
				{children}
			</motion.div>
		</div>
	);
}

export default function Education() {
	const { t } = useLanguage();
	const certificationsByYear = {
		2026: [
			{
				icon: faMedal,
				title: "ex.Mythical Immortal 101",
				organizer: "Organizer: Mobile Legends: Bang Bang",
				details: "Description: Roamer Only",
				date: "October 27, 2026",
				location: "Bojonegoro No.1 Minotour, Indonesia",
				color: "from-yellow-400 to-orange-500",
			},
			{
				icon: faGraduationCap,
				title: "Capital Market School",
				subtitle: "Capital Market School",
				organizer: "Organizer: Indonesia Stock Exchange",
				details: "Activity: Capital Market School Program",
				date: "June 25, 2026",
				location: "Surabaya, Indonesia",
				color: "from-blue-500 to-purple-600",
			},
		],
		2025: [
			{
				icon: faMedal,
				title: "Second Place",
				subtitle: "Retail Department Video Competition",
				organizer:
					"Organizer: Retail Management Student Association, Bojonegoro University",
				details: "Event: Retail Management Connect Vol. 1",
				achievement:
					"Achievement: 2nd Place in Department Video Competition",
				date: "July 10, 2025",
				color: "from-yellow-400 to-orange-500",
			},
			{
				icon: faAward,
				title: "Public Speaking Training",
				subtitle: "Student Advance Program",
				organizer: "Organizer: Bojonegoro University",
				details: "Program: Student Advance Program",
				period: "Even Semester 2024/2025",
				assessment: "Assessment: Satisfactory",
				date: "Certificate issued: August 29, 2025",
				color: "from-blue-500 to-purple-600",
			},
			{
				icon: faAward,
				title: "Active Participant",
				subtitle: "Retail Management Connect Vol. 1",
				organizer:
					"Retail Management Student Association, Bojonegoro University",
				details:
					"Activity: Retail Management Study Program Orientation 2024/2025",
				date: "January 4–6, 2025",
				location: "Bojonegoro, Indonesia",
				color: "from-amber-500 to-yellow-600",
			},
			{
				icon: faGraduationCap,
				title: "Faculty Orientation Participant",
				subtitle: "Faculty of Economics Study Orientation II",
				organizer:
					"Student Executive Board, Faculty of Economics, Bojonegoro University",
				details: "Activity: Faculty of Economics Orientation II",
				period: "Event period: October 5–6, 2024",
				date: "Certificate issued: June 28, 2025",
				color: "from-purple-500 to-indigo-600",
			},
		],
	};

	const allCertifications = Object.entries(certificationsByYear)
		.sort(([a], [b]) => parseInt(b) - parseInt(a))
		.flatMap(([year, certifications]) =>
			certifications.map((certification) => ({
				...certification,
				year,
			}))
		);

	return (
		<Wrapper>
			<section className="grid gap-8 md:gap-12">
				{/* Header */}
				<motion.div
					className="text-center space-y-2"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
				>
					<h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-white">
						{t("Education")}
					</h1>
					<p className="text-gray-300 max-w-[800px] mx-auto">
						{t("Get to know more about my educational background and professional development.")}
					</p>
				</motion.div>

				{/* Main Content */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{/* Education Section */}
					<motion.div
						className="px-5"
						initial={{ opacity: 0, x: -50 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, delay: 0.2 }}
					>
						<div className="font-medium text-lg mb-4 text-purple-300">
							{t("2024 - Present")}
						</div>

						<div>
							<h2 className="font-semibold text-xl text-white">
								{t("Bojonegoro University")}
							</h2>

							<h3 className="text-md font-normal mb-3 text-purple-200">
								{t("Bachelor's Degree in Retail Management | Faculty of Economics and Business")}
							</h3>

							<div className="gap-4 mb-4 flex items-stretch md:h-[300px] xl:h-[400px]">
								<div className="flex-[1] transition-all duration-300 ease-in-out hover:flex-[3] group">
									<Image
										src={Me5}
										width={400}
										height={225}
										alt={t("University")}
										className="rounded-lg w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out"
									/>
								</div>

								<div className="flex-[1] transition-all duration-300 ease-in-out hover:flex-[3] group">
									<Image
										src={Me4}
										width={400}
										height={225}
										alt={t("University")}
										className="rounded-lg w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out"
									/>
								</div>

								<div className="flex-[1] transition-all duration-300 ease-in-out hover:flex-[3] group">
									<Image
										src={Me6}
										width={400}
										height={225}
										alt={t("University")}
										className="rounded-lg w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out"
									/>
								</div>
							</div>

							<div className="flex items-center gap-2">
								<p className="text-gray-300 text-justify title text-lg">
									{t("I am currently pursuing a Bachelor's degree in")}{" "}
									<span className="text-purple-200 font-medium">
										{t("Retail Management at Bojonegoro University")}
									</span>
									{t(". My academic journey focuses on business operations, retail management, marketing strategies, and consumer behavior.")}
									<br />
									<br />
									{t("Throughout my studies, I have explored fields such as")}{" "}
									<span className="text-purple-200 font-medium">
										{t("retail operations, inventory management, supply chain management, sales, and digital marketing")}
									</span>
									{t(". These areas have helped me understand how businesses operate, adapt to market needs, and create value for customers.")}
									<br />
									<br />
									{t("I aim to apply the knowledge and skills I have gained throughout my education in real-world business environments while continuing to develop my professional capabilities.")}
								</p>
							</div>

							<div className="flex flex-wrap gap-2 mt-4 text-sm">
								<div className="bg-purple-700/40 border border-purple-400/30 text-purple-100 px-3 py-1 rounded-2xl">
									{t("Retail Management")}
								</div>
								<div className="bg-purple-700/40 border border-purple-400/30 text-purple-100 px-3 py-1 rounded-2xl">
									{t("Business Management")}
								</div>
							</div>
						</div>
					</motion.div>

					{/* Certifications Section */}
					<motion.div
						className="flex flex-col justify-start px-5 md:px-0"
						initial={{ opacity: 0, x: 50 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, delay: 0.4 }}
					>
						<h2 className="font-semibold text-xl mt-7 text-white">
							{t("Certifications")}
						</h2>

						<p className="text-md font-normal mb-3 md:mb-6 text-gray-300">
							{t("Certificates, training programs, and academic achievements.")}
						</p>

						<div className="space-y-4">
							{allCertifications.map((certification, index) => (
								<motion.div
									key={`${certification.year}-${index}`}
									className="group"
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{
										duration: 0.5,
										delay: index * 0.05,
									}}
								>
									{/* Year Indicator */}
									{index === 0 ||
									allCertifications[index - 1]?.year !==
										certification.year ? (
										<div className="flex items-center gap-3 mb-3 mt-2">
											<div className="w-8 h-8 rounded-full bg-purple-800/70 border border-purple-400/30 flex items-center justify-center">
												<span className="text-xs font-bold text-purple-100">
													{certification.year}
												</span>
											</div>

											<div className="flex-1 h-px bg-gradient-to-r from-purple-400/50 to-transparent"></div>
										</div>
									) : null}

									{/* Certification Card */}
									<div className="bg-purple-950/60 backdrop-blur-md border border-purple-400/20 rounded-2xl p-4 shadow-lg hover:bg-purple-900/70 hover:border-purple-400/40 transition-all duration-300 hover:shadow-purple-900/40 grayscale hover:grayscale-0">
										<div className="flex items-start gap-4">
											<div
												className={`aspect-square w-10 shrink-0 rounded-full bg-gradient-to-r ${certification.color} flex items-center justify-center text-white transition-all duration-300`}
											>
												<FontAwesomeIcon
													icon={certification.icon}
													className="text-white h-5 w-5"
												/>
											</div>

											<div className="min-w-0">
												<h3 className="font-medium text-white">
													{certification.title ? t(certification.title) : certification.title}
												</h3>

												<p className="text-sm text-gray-300">
													{certification.subtitle ? t(certification.subtitle) : certification.subtitle}
												</p>

												<p className="text-xs text-gray-400 mt-2">
													{certification.organizer ? t(certification.organizer) : certification.organizer}
												</p>

												<p className="text-xs text-purple-200 mt-1">
													{certification.details ? t(certification.details) : certification.details}
												</p>

												{certification.achievement && (
													<p className="text-xs text-purple-200 mt-1">
														{certification.achievement ? t(certification.achievement) : certification.achievement}
													</p>
												)}

												{certification.period && (
													<p className="text-xs text-purple-200 mt-1">
														{certification.period ? t(certification.period) : certification.period}
													</p>
												)}

												{certification.assessment && (
													<p className="text-xs text-purple-200 mt-1">
														{certification.assessment ? t(certification.assessment) : certification.assessment}
													</p>
												)}

												<div className="text-xs text-purple-300 mt-2">
													{certification.date ? t(certification.date) : certification.date}
												</div>

												{certification.location && (
													<div className="text-xs text-gray-400 mt-1">
														{certification.location ? t(certification.location) : certification.location}
													</div>
												)}
											</div>
										</div>
									</div>
								</motion.div>
							))}
						</div>
					</motion.div>
				</div>
			</section>
		</Wrapper>
	);
}
