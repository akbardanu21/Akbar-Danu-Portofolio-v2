"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faMusic } from "@fortawesome/free-solid-svg-icons";

const PLAYLIST_EMBED_URL =
	"https://www.youtube.com/embed/videoseries?list=PLasCo4J0LvvE&autoplay=1&playsinline=1&rel=0";

export default function SoundtrackPlayer() {
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		const handlePlaySoundtrack = () => setIsOpen(true);

		window.addEventListener("portfolio:play-soundtrack", handlePlaySoundtrack);
		return () => {
			window.removeEventListener("portfolio:play-soundtrack", handlePlaySoundtrack);
		};
	}, []);

	if (!isOpen) return null;

	return (
		<aside
			className="fixed bottom-4 right-4 z-[80] w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-purple-400/40 bg-[#09060f] shadow-[0_16px_60px_rgba(0,0,0,0.6)]"
			aria-label="Persistent soundtrack player"
		>
			<div className="flex items-center justify-between gap-3 border-b border-purple-400/20 px-4 py-3">
				<div className="flex min-w-0 items-center gap-2">
					<FontAwesomeIcon icon={faMusic} className="text-sm text-purple-300" />
					<div className="min-w-0">
						<p className="truncate text-sm font-semibold text-white">My Soundtrack</p>
						<p className="text-[10px] uppercase tracking-[0.16em] text-purple-300/70">
							Playing across pages
						</p>
					</div>
				</div>
				<button
					type="button"
					onClick={() => setIsOpen(false)}
					aria-label="Stop and close soundtrack player"
					title="Stop music"
					className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-purple-400/25 text-gray-300 transition-colors hover:bg-purple-500/20 hover:text-white"
				>
					<FontAwesomeIcon icon={faXmark} />
				</button>
			</div>

			<div className="bg-black">
				<iframe
					className="block w-full"
					height="190"
					src={PLAYLIST_EMBED_URL}
					title="My Soundtrack YouTube playlist"
					allow="autoplay; encrypted-media; picture-in-picture; web-share"
					allowFullScreen
					referrerPolicy="strict-origin-when-cross-origin"
				/>
			</div>
		</aside>
	);
}
