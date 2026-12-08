"use client";

export default function AmbientBackground() {
	return (
		<div className="flowing-wave-container" aria-hidden="true">
			<svg
				className="flowing-waves"
				viewBox="0 0 1920 1080"
				preserveAspectRatio="xMidYMid slice"
				focusable="false"
			>
				<defs>
					<linearGradient id="wave-light-1" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.02" />
						<stop offset="48%" stopColor="#a78bfa" stopOpacity="0.46" />
						<stop offset="100%" stopColor="#7c3aed" stopOpacity="0.04" />
					</linearGradient>
					<linearGradient id="wave-light-2" x1="100%" y1="0%" x2="0%" y2="100%">
						<stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.02" />
						<stop offset="52%" stopColor="#c084fc" stopOpacity="0.34" />
						<stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.03" />
					</linearGradient>
					<linearGradient id="wave-light-3" x1="0%" y1="100%" x2="100%" y2="0%">
						<stop offset="0%" stopColor="#a78bfa" stopOpacity="0.02" />
						<stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.28" />
						<stop offset="100%" stopColor="#ddd6fe" stopOpacity="0.02" />
					</linearGradient>
					<linearGradient id="wave-dark-1" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" stopColor="#7c3aed" stopOpacity="0.02" />
						<stop offset="48%" stopColor="#a78bfa" stopOpacity="0.66" />
						<stop offset="100%" stopColor="#6d28d9" stopOpacity="0.06" />
					</linearGradient>
					<linearGradient id="wave-dark-2" x1="100%" y1="0%" x2="0%" y2="100%">
						<stop offset="0%" stopColor="#6d28d9" stopOpacity="0.03" />
						<stop offset="52%" stopColor="#c084fc" stopOpacity="0.52" />
						<stop offset="100%" stopColor="#7c3aed" stopOpacity="0.04" />
					</linearGradient>
					<linearGradient id="wave-dark-3" x1="0%" y1="100%" x2="100%" y2="0%">
						<stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.02" />
						<stop offset="50%" stopColor="#a855f7" stopOpacity="0.44" />
						<stop offset="100%" stopColor="#6d28d9" stopOpacity="0.03" />
					</linearGradient>
				</defs>

				<path
					className="wave-ribbon ribbon-1"
					d="M-160 260 C 190 20 500 90 770 300 C 1050 520 1320 560 1620 350 C 1780 240 1900 210 2110 300 L 2110 430 C 1850 330 1770 390 1650 480 C 1320 720 1030 650 700 420 C 430 230 180 180 -160 420 Z"
					fill="url(#wave-light-1)"
				/>
				<path
					className="wave-ribbon ribbon-2"
					d="M-180 560 C 150 330 430 360 720 560 C 1030 770 1330 850 1620 650 C 1790 530 1940 500 2130 570 L 2130 690 C 1900 620 1780 680 1660 770 C 1320 1010 1010 900 650 680 C 370 510 150 500 -180 720 Z"
					fill="url(#wave-light-2)"
				/>
				<path
					className="wave-ribbon ribbon-3"
					d="M-150 850 C 170 650 430 650 690 800 C 980 970 1260 1040 1530 880 C 1770 740 1940 740 2130 810 L 2130 900 C 1900 850 1780 890 1570 1010 C 1260 1180 940 1110 630 930 C 360 780 150 790 -150 970 Z"
					fill="url(#wave-light-3)"
				/>
			</svg>
		</div>
	);
}
