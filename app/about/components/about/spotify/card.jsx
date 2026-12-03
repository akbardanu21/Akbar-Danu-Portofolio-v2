"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faPlay } from "@fortawesome/free-solid-svg-icons";

const Card = () => {
	const startSoundtrack = () => {
		window.dispatchEvent(new Event("portfolio:play-soundtrack"));
	};

	return (
		<div className="mt-6 w-full overflow-hidden rounded-2xl border border-purple-400/35 bg-[#09060f] p-4 shadow-[0_12px_45px_rgba(88,28,135,0.16)] md:p-5">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex min-w-0 items-center gap-3">
					<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10">
						<FontAwesomeIcon icon={faYoutube} className="text-2xl text-purple-200" />
					</div>
					<div className="min-w-0">
						<h3 className="text-lg font-semibold text-white md:text-xl">
							My Soundtrack
						</h3>
						<p className="text-xs text-gray-400 md:text-sm">
							A playlist of songs I enjoy
					</p>
					</div>
				</div>

				<button
					type="button"
					onClick={startSoundtrack}
					className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-purple-300/40 bg-purple-500/15 px-5 py-3 text-sm font-semibold text-purple-100 transition-colors duration-300 hover:border-purple-200/70 hover:bg-purple-500/30 sm:w-auto"
				>
					<FontAwesomeIcon icon={faPlay} className="text-xs" />
					Play playlist
				</button>
			</div>
			<p className="mt-3 text-xs text-gray-500">
				The music player stays available as you explore the website
			</p>
		</div>
	);
};

export default Card;
