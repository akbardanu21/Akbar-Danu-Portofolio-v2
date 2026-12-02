"use client";

import { useEffect, useRef } from "react";

export default function AmbientBackground() {
	const backgroundRef = useRef(null);

	useEffect(() => {
		const background = backgroundRef.current;
		if (!background) return;

		const reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;

		if (reducedMotion) return;

		const orbs = Array.from(
			background.querySelectorAll("[data-ambient-orb]")
		);

		let scrollDistance = 0;
		let lastWindowY = window.scrollY;
		let lastTouchY = 0;
		let animationFrame = 0;

		const updateOrbs = () => {
			const progress = scrollDistance * 0.0022;

			orbs.forEach((orb, index) => {
				const phase = index * 1.63;
				const x = Math.sin(progress + phase) * (58 + index * 13);
				const y =
					Math.cos(progress * 0.82 + phase * 0.9) *
					(48 + index * 15);
				const scale =
					1 + Math.sin(progress * 0.55 + phase) * 0.055;

				orb.style.transform =
					`translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
			});

			animationFrame = 0;
		};

		const scheduleUpdate = () => {
			if (!animationFrame) {
				animationFrame = window.requestAnimationFrame(updateOrbs);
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

		window.addEventListener("wheel", handleWheel, { passive: true });
		window.addEventListener("scroll", handleScroll, { passive: true });
		window.addEventListener("touchstart", handleTouchStart, {
			passive: true,
		});
		window.addEventListener("touchmove", handleTouchMove, {
			passive: true,
		});

		return () => {
			window.removeEventListener("wheel", handleWheel);
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("touchstart", handleTouchStart);
			window.removeEventListener("touchmove", handleTouchMove);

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
				data-ambient-orb
				className="ambient-orb ambient-orb--violet"
			/>
			<span
				data-ambient-orb
				className="ambient-orb ambient-orb--blue"
			/>
			<span
				data-ambient-orb
				className="ambient-orb ambient-orb--pink"
			/>
			<span
				data-ambient-orb
				className="ambient-orb ambient-orb--cyan"
			/>
		</div>
	);
}
