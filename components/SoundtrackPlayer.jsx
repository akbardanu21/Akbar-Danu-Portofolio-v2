"use client";

import { useEffect, useRef, useState } from "react";

const PLAYLIST_ID = "PLasCo4J0LvvE";

export default function SoundtrackPlayer() {
	const iframeRef = useRef(null);
	const playingRef = useRef(false);
	const [playerSrc, setPlayerSrc] = useState("");

	useEffect(() => {
		const announceState = (isPlaying) => {
			playingRef.current = isPlaying;
			window.dispatchEvent(
				new CustomEvent("portfolio:soundtrack-state", {
					detail: { isPlaying },
				})
			);
		};

		const sendCommand = (func) => {
			iframeRef.current?.contentWindow?.postMessage(
				JSON.stringify({ event: "command", func, args: [] }),
				"*"
			);
		};

		const startSoundtrack = () => {
			if (!playerSrc) {
				const origin = encodeURIComponent(window.location.origin);
				setPlayerSrc(
					`https://www.youtube.com/embed/videoseries?list=${PLAYLIST_ID}&enablejsapi=1&autoplay=1&playsinline=1&rel=0&origin=${origin}`
				);
				announceState(true);
				return;
			}

			sendCommand("playVideo");
			announceState(true);
		};

		const toggleSoundtrack = () => {
			if (!playerSrc) {
				startSoundtrack();
				return;
			}

			const nextIsPlaying = !playingRef.current;
			sendCommand(nextIsPlaying ? "playVideo" : "pauseVideo");
			announceState(nextIsPlaying);
		};

		window.addEventListener("portfolio:play-soundtrack", startSoundtrack);
		window.addEventListener("portfolio:toggle-soundtrack", toggleSoundtrack);

		return () => {
			window.removeEventListener("portfolio:play-soundtrack", startSoundtrack);
			window.removeEventListener("portfolio:toggle-soundtrack", toggleSoundtrack);
		};
	}, [playerSrc]);

	if (!playerSrc) return null;

	return (
		<iframe
			ref={iframeRef}
			src={playerSrc}
			title="Background music player"
			allow="autoplay; encrypted-media; picture-in-picture; web-share"
			referrerPolicy="strict-origin-when-cross-origin"
			aria-hidden="true"
			tabIndex={-1}
			className="pointer-events-none fixed left-[-10000px] top-0 h-[200px] w-[200px] opacity-0"
			onLoad={() => {
				if (playingRef.current) {
					iframeRef.current?.contentWindow?.postMessage(
						JSON.stringify({ event: "command", func: "playVideo", args: [] }),
						"*"
					);
				}
			}}
		/>
	);
}
