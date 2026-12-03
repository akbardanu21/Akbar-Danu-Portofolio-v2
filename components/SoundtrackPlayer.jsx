"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const PLAYLIST_ID = "PLasCo4J0LvvE";

export default function SoundtrackPlayer() {
	const pathname = usePathname();
	const [isMobile, setIsMobile] = useState(false);
	const isAboutPage = pathname === "/about" || pathname.startsWith("/about/");
	const showMobileMiniPlayer = isMobile && isAboutPage;

	const playerMountRef = useRef(null);
	const playerRef = useRef(null);
	const playerReadyRef = useRef(false);
	const playlistReadyRef = useRef(false);
	const isPlayingRef = useRef(false);
	const [playerStatus, setPlayerStatus] = useState("loading");

	useEffect(() => {
		const mediaQuery = window.matchMedia("(max-width: 767px)");
		const updateDeviceMode = () => setIsMobile(mediaQuery.matches);
		updateDeviceMode();
		mediaQuery.addEventListener("change", updateDeviceMode);
		return () => mediaQuery.removeEventListener("change", updateDeviceMode);
	}, []);

	useEffect(() => {
		if (!isMobile || isAboutPage) return;

		const player = playerRef.current;
		if (!player || !playerReadyRef.current) return;

		player.pauseVideo();
		isPlayingRef.current = false;
		window.dispatchEvent(
			new CustomEvent("portfolio:soundtrack-state", {
				detail: { isPlaying: false, isReady: true },
			})
		);
	}, [isMobile, isAboutPage]);

	useEffect(() => {
		// Mobile uses the visible About-page iframe; keep this global API player for desktop only.
		if (window.matchMedia("(max-width: 767px)").matches) return;

		let cancelled = false;

		const announceState = (isPlaying, isReady = playlistReadyRef.current) => {
			isPlayingRef.current = isPlaying;
			window.dispatchEvent(
				new CustomEvent("portfolio:soundtrack-state", {
					detail: { isPlaying, isReady },
				})
			);
		};

		const runAction = (action) => {
			const player = playerRef.current;

			// Never defer playback: on mobile, a delayed play call is no longer
			// connected to the user's tap and may be blocked by browser policy.
			if (!player || !playerReadyRef.current || !playlistReadyRef.current) {
				return;
			}

			switch (action) {
				case "play":
					player.playVideo();
					break;
				case "pause":
					player.pauseVideo();
					break;
				case "next":
					player.nextVideo();
					break;
				case "previous":
					player.previousVideo();
					break;
				default:
					break;
			}
		};

		const handlePlay = () => runAction("play");
		const handleNext = () => runAction("next");
		const handlePrevious = () => runAction("previous");
		const handleToggle = () => {
			const player = playerRef.current;
			if (!player || !playerReadyRef.current || !playlistReadyRef.current) return;

			const states = window.YT?.PlayerState || {};
			const currentState = player.getPlayerState?.();
			const shouldPause =
				currentState === states.PLAYING ||
				currentState === states.BUFFERING;

			runAction(shouldPause ? "pause" : "play");
		};
		const handleRequestState = () =>
			announceState(isPlayingRef.current, playlistReadyRef.current);

		window.addEventListener("portfolio:play-soundtrack", handlePlay);
		window.addEventListener("portfolio:toggle-soundtrack", handleToggle);
		window.addEventListener("portfolio:next-soundtrack", handleNext);
		window.addEventListener("portfolio:previous-soundtrack", handlePrevious);
		window.addEventListener("portfolio:request-soundtrack-state", handleRequestState);
		announceState(false, false);

		const createPlayer = () => {
			if (
				cancelled ||
				!playerMountRef.current ||
				!window.YT?.Player ||
				playerRef.current
			) {
				return;
			}

			playerRef.current = new window.YT.Player(playerMountRef.current, {
				width: "480",
				height: "270",
				playerVars: {
					listType: "playlist",
					list: PLAYLIST_ID,
					controls: 1,
					playsinline: 1,
					rel: 0,
					enablejsapi: 1,
					origin: window.location.origin,
				},
				events: {
					onReady: () => {
						playerReadyRef.current = true;
						playlistReadyRef.current = true;
						setPlayerStatus("ready");
						announceState(false, true);
					},
					onStateChange: (event) => {
						const states = window.YT?.PlayerState || {};

						if (event.data === states.CUED) {
							setPlayerStatus("ready");
							announceState(false, true);
						}

						if (event.data === states.PLAYING) {
							setPlayerStatus("playing");
							announceState(true, true);
						}

						if (event.data === states.PAUSED || event.data === states.ENDED) {
							setPlayerStatus("ready");
							announceState(false, true);
						}
					},
					onAutoplayBlocked: () => {
						setPlayerStatus("tap-to-play");
						announceState(false, true);
					},
					onError: () => {
						setPlayerStatus("error");
						announceState(false, false);
					},
				},
			});
		};

		if (window.YT?.Player) {
			createPlayer();
		} else {
			const previousReady = window.onYouTubeIframeAPIReady;
			window.onYouTubeIframeAPIReady = () => {
				if (typeof previousReady === "function") previousReady();
				createPlayer();
			};

			if (!document.getElementById("youtube-iframe-api")) {
				const script = document.createElement("script");
				script.id = "youtube-iframe-api";
				script.src = "https://www.youtube.com/iframe_api";
				script.async = true;
				document.head.appendChild(script);
			}
		}

		return () => {
			cancelled = true;
			window.removeEventListener("portfolio:play-soundtrack", handlePlay);
			window.removeEventListener("portfolio:toggle-soundtrack", handleToggle);
			window.removeEventListener("portfolio:next-soundtrack", handleNext);
			window.removeEventListener("portfolio:previous-soundtrack", handlePrevious);
			window.removeEventListener("portfolio:request-soundtrack-state", handleRequestState);
			if (playerRef.current?.destroy) playerRef.current.destroy();
			playerRef.current = null;
			playerReadyRef.current = false;
			playlistReadyRef.current = false;
		};
	}, []);

	return (
		<div
			aria-label={showMobileMiniPlayer ? "YouTube soundtrack mini player" : undefined}
			aria-hidden={!showMobileMiniPlayer}
			className={
				showMobileMiniPlayer
					? "relative mx-auto my-6 aspect-video w-[min(90vw,320px)] overflow-hidden rounded-xl border border-purple-300/40 bg-black pointer-events-auto"
					: "pointer-events-none fixed bottom-0 left-0 -z-50 h-[200px] w-[200px] overflow-hidden opacity-0"
			}
		>
			<div
				ref={playerMountRef}
				className="h-full w-full [&_iframe]:!h-full [&_iframe]:!w-full"
			/>
		</div>
	);
}
