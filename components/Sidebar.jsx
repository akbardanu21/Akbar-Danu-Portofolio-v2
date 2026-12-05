
"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faHome,
	faUser,
	faFolderOpen,
	faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { useFullPage } from "@alvalens/react-fullpage-snap";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const navItems = [
	{ icon: faHome, label: "Go to Home section", anchor: "home" },
	{ icon: faUser, label: "Go to About section", anchor: "about" },
	{ icon: faFolderOpen, label: "Go to Projects section", anchor: "projects" },
	{ icon: faEnvelope, label: "Go to Contact section", anchor: "contact" },
];

const Sidebar = () => {
	const { moveTo, activeIndex, isScrolling, scrollDirection } = useFullPage();
	const [selectedIndex, setSelectedIndex] = useState(activeIndex);
	const navigationByClick = useRef(false);

	useEffect(() => {
		if (!isScrolling || !scrollDirection) return;

		if (navigationByClick.current) {
			navigationByClick.current = false;
			return;
		}

		setSelectedIndex((currentIndex) => {
			const nextIndex =
				currentIndex + (scrollDirection === "down" ? 1 : -1);
			return Math.max(0, Math.min(navItems.length - 1, nextIndex));
		});
	}, [isScrolling, scrollDirection]);

	return (
		<div className="theme-glass-sidebar hidden md:flex fixed z-40 h-[50vh] w-14 flex-col justify-between items-center p-4 left-0 top-1/4 rounded-e-3xl">
			<ul
				id="sidebar"
				className="flex flex-col justify-evenly items-center h-full text-white">
				{navItems.map((item, index) => (
					<li key={item.anchor} data-menuanchor={item.anchor}>
						<button
							aria-label={item.label}
							onClick={() => {
								if (isScrolling) return;

								setSelectedIndex(index);
								if (index !== activeIndex) {
									navigationByClick.current = true;
									moveTo(index);
								}
							}}
							className="relative z-0 flex items-center justify-center w-10 h-10">
							{selectedIndex === index && (
								<motion.div
									layoutId="sidebar-active"
									className="theme-glass-sidebar-active absolute left-1/2 top-1/2 z-0 h-14 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
									transition={{
										type: "spring",
										stiffness: 350,
										damping: 30,
									}}
								/>
							)}
							<FontAwesomeIcon
								icon={item.icon}
								className={`relative z-10 text-xl text-white transition-transform duration-300 ${
									selectedIndex === index
										? "scale-110"
										: "scale-100"
								}`}
							/>
						</button>
					</li>
				))}
			</ul>
		</div>
	);
};

export default Sidebar;
