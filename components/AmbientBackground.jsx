"use client";

import { useEffect, useRef } from "react";

export default function AmbientBackground() {
	const backgroundRef = useRef(null);

	useEffect(() => {
		const background = backgroundRef.current;
		if (!background) return;

		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;

		if (reduceMotion) return;

		const glows = Array.from(
			background.querySelectorAll("[data-ambient-glow]")
		);

		if (glows.length === 0) return;

		let scrollDistance = window.scrollY;
		let lastWindowY = window.scrollY;
		let lastTouchY = 0;
		let animationFrame = 0;

		const updateGlows = () => {
			const progress = scrollDistance * 0.0016;
			const width = window.innerWidth;
			const height = window.innerHeight;

			glows.forEach((glow, index) => {
				const phase = [0.2, 1.9, 3.6, 5.1][index] ?? index * 1.4;
				const speed = [0.78, 0.62, 0.91, 0.7][index] ?? 0.75;

				const x =
					Math.sin(progress * speed + phase) * width * 0.25 +
					Math.sin(progress * 0.34 + phase * 1.7) * width * 0.085;

				const y =
					Math.cos(progress * (speed * 0.73) + phase) * height * 0.22 +
					Math.sin(progress * 0.29 + phase * 1.3) * height * 0.085;

				const scale =
					1 + Math.sin(progress * 0.46 + phase) * 0.12;

				glow.style.transform =
					`translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
			});

			animationFrame = 0;
		};

		const scheduleUpdate = () => {
			if (!animationFrame) {
				animationFrame = window.requestAnimationFrame(updateGlows);
			}
		};

		const handleWheel = (event) => {
			scrollDistance += event.deltaY;
			scheduleUpdate();
		};

		const handleScroll = () => {
			const currentY = window.scrollY;

			if (currentY !== lastWindowY) {
				scrollDistance = currentY;
				lastWindowY = currentY;
				scheduleUpdate();
			}
		};

		const handleTouchStart = (event) => {
			lastTouchY = event.touches[0]?.clientY ?? 0;
		};

		const handleTouchMove = (event) => {
			const currentY = event.touches[0]?.clientY;
			if (currentY === undefined) return;

			scrollDistance += lastTouchY - currentY;
			lastTouchY = currentY;
			scheduleUpdate();
		};

		window.addEventListener("wheel", handleWheel, {
			passive: true,
			capture: true,
		});
		window.addEventListener("scroll", handleScroll, { passive: true });
		window.addEventListener("touchstart", handleTouchStart, {
			passive: true,
			capture: true,
		});
		window.addEventListener("touchmove", handleTouchMove, {
			passive: true,
			capture: true,
		});

		scheduleUpdate();

		return () => {
			window.removeEventListener("wheel", handleWheel, true);
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("touchstart", handleTouchStart, true);
			window.removeEventListener("touchmove", handleTouchMove, true);

			if (animationFrame) {
				window.cancelAnimationFrame(animationFrame);
			}
		};
	}, []);

	return (
		<div
			ref={backgroundRef}
			className="ambient-background"
			aria-hidden="true"
		>
			<span data-ambient-glow className="ambient-glow ambient-glow--one" />
			<span data-ambient-glow className="ambient-glow ambient-glow--two" />
			<span data-ambient-glow className="ambient-glow ambient-glow--three" />
			<span data-ambient-glow className="ambient-glow ambient-glow--four" />
		</div>
	);
}
