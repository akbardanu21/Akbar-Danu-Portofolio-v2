import Link from "next/link";

const FixedButton = ({ children, href = '/' }) => (
	<Link
		href={href}
		className="theme-glass-control fixed top-[76px] left-4 md:top-2 md:left-10 z-[60] flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-0 transition duration-300 ease-in-out" aria-label="kembali">
		{children}
	</Link>
);

export default FixedButton;
