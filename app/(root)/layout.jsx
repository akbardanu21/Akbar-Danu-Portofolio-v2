"use client";
import Sidebar from "@/components/Sidebar";
import { FullPageProvider } from "@alvalens/react-fullpage-snap";
import { HomeBackToTop } from "@/components/BackToTop";

export default function RootLayout({ children }) {
	return (
		<FullPageProvider
			anchors={["home", "about", "projects", "contact"]}
			scrollingSpeed={1000}
			menu="#sidebar"
			lockAnchors={false}>
			<Sidebar />
			<HomeBackToTop />
			{children}
		</FullPageProvider>
	);
}
