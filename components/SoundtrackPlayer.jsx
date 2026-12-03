"use client";

import { useEffect, useRef, useState } from "react";

const PLAYLIST_ID = "PLasCo4J0LvvE";

export default function SoundtrackPlayer() {
	const playerMountRef = useRef(null);
	const playerRef = useRef(null);
	const playerReadyRef = useRef(false);
	const playlistReadyRef = useRef(false);
	const isPlayingRef = useRef(false);
	const [playerStatus, setPlayerStatus] = useState("loading");

	useEffect(() => {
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
		const handleToggle = () =>
			runAction(isPlayingRef.current ? "pause" : "play");

		window.addEventListener("portfolio:play-soundtrack", handlePlay);
		window.addEventListener("portfolio:toggle-soundtrack", handleToggle);
		window.addEventListener("portfolio:next-soundtrack", handleNext);
		window.addEventListener("portfolio:previous-soundtrack", handlePrevious);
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
					onReady: (event) => {
						playerReadyRef.current = true;
						setPlayerStatus("loading-playlist");
						event.target.cuePlaylist({
							listType: "playlist",
							list: PLAYLIST_ID,
							index: 0,
						});
					},
					onStateChange: (event) => {
						const states = window.YT?.PlayerState || {};

						if (event.data === states.CUED) {
							playlistReadyRef.current = true;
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
			if (playerRef.current?.destroy) playerRef.current.destroy();
			playerRef.current = null;
			playerReadyRef.current = false;
			playlistReadyRef.current = false;
		};
	}, []);

	return (
		<section
			id="my-soundtrack-player"
			className="relative z-20 flex w-full justify-center border-t border-purple-400/15 bg-[#07050b] px-4 py-8"
		>
			<div className="w-full max-w-[480px]">
				<div className="mb-3 flex items-center justify-between gap-3">
					<div>
						<p className="text-sm font-semibold text-white">My Soundtrack</p>
						<p className="text-xs text-gray-500">YouTube playlist</p>
					</div>
					<p className="text-[10px] uppercase tracking-[0.15em] text-purple-300/70">
						{playerStatus === "playing"
							? "playing"
							: playerStatus === "loading" || playerStatus === "loading-playlist"
								? "loading player"
								: playerStatus === "tap-to-play"
									? "browser blocked playback"
									: playerStatus === "error"
										? "player error"
										: "ready"}
					</p>
				</div>
				<div className="aspect-video min-h-[200px] w-full overflow-hidden rounded-xl border border-purple-400/25 bg-black [&_iframe]:h-full [&_iframe]:w-full">
					<div ref={playerMountRef} className="h-full min-h-[200px] w-full" />
				</div>
			</div>
		</section>
	);
}
