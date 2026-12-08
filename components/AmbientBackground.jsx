"use client";

export default function AmbientBackground() {
	return (
		<div className="ambient-background" aria-hidden="true">
			<span className="ambient-wallpaper ambient-wallpaper--light" />
			<span className="ambient-wallpaper ambient-wallpaper--dark" />
		</div>
	);
}
