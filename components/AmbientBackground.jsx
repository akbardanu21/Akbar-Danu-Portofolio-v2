"use client";

export default function AmbientBackground() {
	return (
		<div className="ambient-background" aria-hidden="true">
			<svg className="ambient-wave ambient-wave--one" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
				<defs>
					<linearGradient id="ambient-violet-one" x1="0" y1="0" x2="1" y2="1">
						<stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.08" />
						<stop offset="48%" stopColor="#A855F7" stopOpacity="0.72" />
						<stop offset="100%" stopColor="#7C3AED" stopOpacity="0.12" />
					</linearGradient>
					<filter id="ambient-wave-glow-one" x="-40%" y="-80%" width="180%" height="260%">
						<feGaussianBlur stdDeviation="22" />
					</filter>
				</defs>
				<path d="M-120 610 C180 260 360 300 620 500 S1080 790 1740 250" stroke="url(#ambient-violet-one)" strokeWidth="150" filter="url(#ambient-wave-glow-one)" />
				<path d="M-120 610 C180 260 360 300 620 500 S1080 790 1740 250" stroke="url(#ambient-violet-one)" strokeWidth="54" />
			</svg>
			<svg className="ambient-wave ambient-wave--two" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
				<defs>
					<linearGradient id="ambient-violet-two" x1="1" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#7C3AED" stopOpacity="0.08" />
						<stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.68" />
						<stop offset="100%" stopColor="#C084FC" stopOpacity="0.10" />
					</linearGradient>
					<filter id="ambient-wave-glow-two" x="-40%" y="-80%" width="180%" height="260%">
						<feGaussianBlur stdDeviation="18" />
					</filter>
				</defs>
				<path d="M-180 230 C210 620 430 700 700 470 S1210 180 1780 620" stroke="url(#ambient-violet-two)" strokeWidth="120" filter="url(#ambient-wave-glow-two)" />
				<path d="M-180 230 C210 620 430 700 700 470 S1210 180 1780 620" stroke="url(#ambient-violet-two)" strokeWidth="42" />
			</svg>
			<svg className="ambient-wave ambient-wave--three" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
				<defs>
					<linearGradient id="ambient-violet-three" x1="0" y1="1" x2="1" y2="0">
						<stop offset="0%" stopColor="#C084FC" stopOpacity="0.08" />
						<stop offset="50%" stopColor="#7C3AED" stopOpacity="0.58" />
						<stop offset="100%" stopColor="#A855F7" stopOpacity="0.08" />
					</linearGradient>
				</defs>
				<path d="M-160 820 C260 500 450 430 760 610 S1260 860 1770 420" stroke="url(#ambient-violet-three)" strokeWidth="34" />
			</svg>
		</div>
	);
}
