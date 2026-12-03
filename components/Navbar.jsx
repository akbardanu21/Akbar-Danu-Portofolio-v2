
"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faPlay,
	faPause,
	faBackwardStep,
	faForwardStep,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const navVariant = {
	open: {
		clipPath: "circle(2000px at calc(100% - 40px) 40px)",
		transition: {
			type: "tween",
			duration: 0.5,
			ease: [0.22, 1, 0.36, 1],
		},
	},
	closed: {
		clipPath: "circle(0px at calc(100% - 40px) 40px)",
		transition: {
			delay: 0.3,
			type: "tween",
			duration: 0.3,
			ease: [0.4, 0, 1, 1],
		},
	},
};

const itemVariants = {
	open: (custom) => ({
		opacity: 1,
		x: 0,
		transition: {
			delay: custom,
			type: "tween",
			duration: 0.3,
			ease: [0.22, 1, 0.36, 1],
		},
	}),
	closed: {
		opacity: 0,
		x: -80,
		transition: {
			type: "tween",
			duration: 0.2,
		},
	},
};

const NavItems = ({ isNavOpen, setIsNavOpen }) => {
	const handleItemClick = () => {
		setIsNavOpen(false);
	};

	return (
		<>
			<motion.div
				className="fixed z-[45] w-full h-screen flex items-center justify-center overflow-hidden"
				variants={navVariant}
				animate={isNavOpen ? "open" : "closed"}
				initial={false}>
				<div className="relative opacity-95 flex flex-col items-center space-x-8 min-h-[100vh] bg-purple-950 min-w-[100vw]">
					<div className="flex flex-col items-center space-y-8 my-auto mx-0 z-50">
						<motion.h1
							variants={itemVariants}
							animate={isNavOpen ? "open" : "closed"}
							className="text-6xl font-bold text-white">
							Menu
						</motion.h1>

						<Link href="/#home">
							<div
								className="text-2xl font-bold text-white"
								onClick={handleItemClick}>
								<motion.h2
									className="text-white hover:text-purple-300 transition-colors duration-300"
									variants={itemVariants}
									animate={isNavOpen ? "open" : "closed"}
									custom={0.1}>
									Home
								</motion.h2>
							</div>
						</Link>

						<Link href="/about">
							<div
								onClick={handleItemClick}
								className="text-2xl font-bold text-white">
								<motion.h2
									className="text-white hover:text-purple-300 transition-colors duration-300"
									variants={itemVariants}
									animate={isNavOpen ? "open" : "closed"}
									custom={0.2}>
									About
								</motion.h2>
							</div>
						</Link>

						<Link href="/projects">
							<div
								onClick={handleItemClick}
								className="text-2xl font-bold text-white">
								<motion.h2
									className="text-white hover:text-purple-300 transition-colors duration-300"
									variants={itemVariants}
									animate={isNavOpen ? "open" : "closed"}
									custom={0.3}>
									Projects
								</motion.h2>
							</div>
						</Link>

						<Link href="/#contact">
							<div
								onClick={handleItemClick}
								className="text-2xl font-bold text-white">
								<motion.h2
									className="text-white hover:text-purple-300 transition-colors duration-300"
									variants={itemVariants}
									animate={isNavOpen ? "open" : "closed"}
									custom={0.4}>
									Contact
								</motion.h2>
							</div>
						</Link>
					</div>
				</div>
			</motion.div>
		</>
	);
};

const Navbar = () => {
	const navRef = useRef(null);
	const [isNavOpen, setIsNavOpen] = useState(false);
	const [isSoundtrackPlaying, setIsSoundtrackPlaying] = useState(false);
	const [isSoundtrackReady, setIsSoundtrackReady] = useState(false);

	useEffect(() => {
		const handleSoundtrackState = (event) => {
			setIsSoundtrackPlaying(Boolean(event.detail?.isPlaying));
			setIsSoundtrackReady(Boolean(event.detail?.isReady));
		};

		window.addEventListener("portfolio:soundtrack-state", handleSoundtrackState);
		return () => {
			window.removeEventListener("portfolio:soundtrack-state", handleSoundtrackState);
		};
	}, []);

	const toggleSoundtrack = () => {
		window.dispatchEvent(new Event("portfolio:toggle-soundtrack"));
	};

	const skipTrack = (direction) => {
		window.dispatchEvent(new Event(`portfolio:${direction}-soundtrack`));
	};

	const toggleNav = () => {
		setIsNavOpen(!isNavOpen);
	};

	return (
		<>
			<nav
				ref={navRef}
				className={`navbar px-3 md:px-24 w-screen fixed transition-colors ease duration-500 ${
					isNavOpen
						? "backdrop-filter backdrop-blur-md bg-purple-950 bg-opacity-70"
						: "backdrop-filter backdrop-blur-md"
				} inset-0 bg-opacity-50 flex flex-row justify-between items-center h-16 z-50`}>
				<div>
					<h1 className="text-2xl ml-2 md:ml-0 text-white transition-colors ease duration-500">
						Akbar Danu
					</h1>
				</div>

				<div className="flex flex-row items-center gap-1 md:gap-3">
					<button
						type="button"
						aria-label="Previous song"
						title="Previous song"
						disabled={!isSoundtrackReady}
						onClick={() => skipTrack("previous")}
						className="flex h-7 w-7 items-center justify-center rounded-full text-gray-300 transition-colors hover:text-purple-200 disabled:cursor-not-allowed disabled:opacity-35 md:h-10 md:w-10"
					>
						<FontAwesomeIcon icon={faBackwardStep} className="text-sm md:text-base" />
					</button>
					<button
						type="button"
						aria-label={!isSoundtrackReady ? "Soundtrack is loading" : isSoundtrackPlaying ? "Pause soundtrack" : "Play soundtrack"}
						aria-pressed={isSoundtrackPlaying}
						title={!isSoundtrackReady ? "Soundtrack is loading" : isSoundtrackPlaying ? "Pause soundtrack" : "Play soundtrack"}
						disabled={!isSoundtrackReady}
						onClick={toggleSoundtrack}
						className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300 md:h-10 md:w-10 ${
							!isSoundtrackReady
								? "cursor-wait border-white/10 bg-black/10 text-gray-500"
								: isSoundtrackPlaying
									? "border-purple-300/60 bg-purple-500/20 text-purple-200"
									: "border-white/15 bg-black/20 text-gray-300 hover:border-purple-300/50 hover:text-white"
						}`}
					>
						<FontAwesomeIcon icon={isSoundtrackPlaying ? faPause : faPlay} className="text-sm" />
						<span className="sr-only">My soundtrack</span>
					</button>
					<button
						type="button"
						aria-label="Next song"
						title="Next song"
						disabled={!isSoundtrackReady}
						onClick={() => skipTrack("next")}
						className="flex h-8 w-8 items-center justify-center rounded-full text-gray-300 transition-colors hover:text-purple-200 disabled:cursor-not-allowed disabled:opacity-35 md:h-10 md:w-10"
					>
						<FontAwesomeIcon icon={faForwardStep} className="text-sm md:text-base" />
					</button>
					<button
						aria-label={isNavOpen ? "Close menu" : "Open menu"}
						className="burger button flex flex-col justify-center items-center space-y-1.5"
						onClick={toggleNav}>
						<div
							className={`w-10 h-1 bg-purple-400 rounded-full transition-all ease duration-300 ${
								isNavOpen ? "rotate-45 translate-y-[2px]" : ""
							}`}></div>
						<div
							className={`w-10 h-1 bg-purple-400 rounded-full transition-all ease duration-300 ${
								isNavOpen ? "-rotate-45 -translate-y-2" : ""
							}`}></div>
					</button>
				</div>
			</nav>

			<NavItems isNavOpen={isNavOpen} setIsNavOpen={setIsNavOpen} />
		</>
	);
};

export default Navbar;
