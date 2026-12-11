"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import {
	faPlay,
	faPause,
	faBackwardStep,
	faForwardStep,
} from "@fortawesome/free-solid-svg-icons";

const Card = () => {
	const { t } = useLanguage();
	const [isPlaying, setIsPlaying] = useState(false);
	const [isReady, setIsReady] = useState(false);

	useEffect(() => {
		const handleSoundtrackState = (event) => {
			setIsPlaying(Boolean(event.detail?.isPlaying));
			setIsReady(Boolean(event.detail?.isReady));
		};

		window.addEventListener("portfolio:soundtrack-state", handleSoundtrackState);
		window.dispatchEvent(new Event("portfolio:request-soundtrack-state"));

		return () => {
			window.removeEventListener("portfolio:soundtrack-state", handleSoundtrackState);
		};
	}, []);

	const toggleSoundtrack = () => {
		window.dispatchEvent(new Event("portfolio:toggle-soundtrack"));
	};

	const skipTrack = (direction) => {
		window.dispatchEvent(new Event(`portfolio:${direction}-soundtrack`));
	};

	return (
		<div className="theme-soundtrack-card mt-6 w-full overflow-hidden rounded-2xl border border-purple-400/35 bg-[#09060f] p-4 shadow-[0_12px_45px_rgba(88,28,135,0.16)] md:p-5">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex min-w-0 items-center gap-3">
					<div className="theme-soundtrack-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10">
						<FontAwesomeIcon icon={faYoutube} className="theme-soundtrack-youtube text-2xl text-purple-200" />
					</div>
					<div className="min-w-0">
						<h3 className="theme-soundtrack-title text-lg font-semibold text-white md:text-xl">
							{t("My Soundtrack")}
						</h3>
						<p className="theme-soundtrack-subtitle text-xs text-gray-400 md:text-sm">
							{t("A playlist of songs I enjoy")}
						</p>
					</div>
				</div>

				<div className="flex w-full items-center justify-center gap-3 sm:w-auto">
					<button
						type="button"
						aria-label={t("Previous song")}
						title={t("Previous song")}
						disabled={!isReady}
						onClick={() => skipTrack("previous")}
						className="theme-soundtrack-control flex h-10 w-10 items-center justify-center rounded-full border border-purple-300/25 text-purple-100 transition-colors hover:bg-purple-500/20 disabled:cursor-not-allowed disabled:opacity-35"
					>
						<FontAwesomeIcon icon={faBackwardStep} />
					</button>

					<button
						type="button"
						aria-label={isPlaying ? t("Pause soundtrack") : t("Play soundtrack")}
						title={isPlaying ? t("Pause soundtrack") : t("Play soundtrack")}
						aria-pressed={isPlaying}
						disabled={!isReady}
						onClick={toggleSoundtrack}
						className="theme-soundtrack-control theme-soundtrack-control-primary flex h-12 w-12 items-center justify-center rounded-full border border-purple-300/50 bg-purple-500/20 text-purple-100 transition-colors hover:bg-purple-500/35 disabled:cursor-not-allowed disabled:opacity-35"
					>
						<FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
					</button>

					<button
						type="button"
						aria-label={t("Next song")}
						title={t("Next song")}
						disabled={!isReady}
						onClick={() => skipTrack("next")}
						className="theme-soundtrack-control flex h-10 w-10 items-center justify-center rounded-full border border-purple-300/25 text-purple-100 transition-colors hover:bg-purple-500/20 disabled:cursor-not-allowed disabled:opacity-35"
					>
						<FontAwesomeIcon icon={faForwardStep} />
					</button>
				</div>
			</div>

			<p className="theme-soundtrack-status mt-3 text-xs text-gray-500">
				{!isReady
					? t("Preparing playlist...")
					: isPlaying
						? t("Now playing · music continues as you explore")
						: t("Paused · press play to continue")}
			</p>
		</div>
	);
};

export default Card;
