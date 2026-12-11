"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { FullPageProvider } from "@alvalens/react-fullpage-snap";

export default function RootLayout({ children }) {
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const mediaQuery = window.matchMedia("(hover: none) and (pointer: coarse)");
		const updateViewport = () => setIsMobile(mediaQuery.matches);
		updateViewport();
		mediaQuery.addEventListener("change", updateViewport);
		return () => mediaQuery.removeEventListener("change", updateViewport);
	}, []);

	return (
		<FullPageProvider
			anchors={["home", "about", "projects", "contact"]}
			scrollingSpeed={1000}
			touchScrolling={!isMobile}
			wheelScrolling={!isMobile}
			menu="#sidebar"
			lockAnchors={false}>
			<Sidebar />
			{children}
		</FullPageProvider>
	);
}
