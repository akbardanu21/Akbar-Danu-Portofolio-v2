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

		const glow = background.querySelector("[data-ambient-glow]");
		if (!glow) return;

		let scrollDistance = 0;
		let lastWindowY = window.scrollY;
		let lastTouchY = 0;
		let animationFrame = 0;

		const updateGlow = () => {
			const progress = scrollDistance * 0.0015;
			const x = Math.sin(progress) * window.innerWidth * 0.46;
			const y = Math.cos(progress * 0.78) * window.innerHeight * 0.36;
			const scale = 1 + Math.sin(progress * 0.42) * 0.045;

			glow.style.transform =
				`translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;

			animationFrame = 0;
		};

		const scheduleUpdate = () => {
			if (!animationFrame) {
				animationFrame = window.requestAnimationFrame(updateGlow);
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

		window.addEventListener("wheel", handleWheel, { passive: true, capture: true });
		window.addEventListener("scroll", handleScroll, { passive: true });
		window.addEventListener("touchstart", handleTouchStart, {
			passive: true,
			capture: true,
		});
		window.addEventListener("touchmove", handleTouchMove, {
			passive: true,
			capture: true,
		});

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
			<span
				data-ambient-glow
				className="ambient-glow"
			/>
		</div>
	);
}
