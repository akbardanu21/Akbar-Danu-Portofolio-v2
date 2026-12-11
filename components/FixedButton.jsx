"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const FixedButton = ({ children, href = '/' }) => {
	const { t } = useLanguage();
	return (
	<Link
		href={href}
		className="project-back-button theme-glass-control fixed top-[76px] left-4 md:top-2 md:left-10 z-[60] flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-0 transition duration-300 ease-in-out" aria-label={t("Go back")}>
		{children}
	</Link>
	);
};

export default FixedButton;
