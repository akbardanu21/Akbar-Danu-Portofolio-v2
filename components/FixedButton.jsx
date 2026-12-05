import Link from "next/link";

const FixedButton = ({ children, href = '/' }) => (
	<Link
		href={href}
		className="theme-glass-control fixed top-2 -left-2 md:left-10 flex h-11 w-11 shrink-0 justify-center items-center rounded-full p-0 transition duration-300 ease-in-out z-50">
		{children}
	</Link>
);

export default FixedButton;
