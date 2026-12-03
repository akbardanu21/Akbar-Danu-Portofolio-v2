"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faYoutube } from "@fortawesome/free-brands-svg-icons";

const Card = () => {
	return (
		<div className="mt-6 w-full overflow-hidden rounded-2xl border border-purple-400/35 bg-[#09060f] p-4 shadow-[0_12px_45px_rgba(88,28,135,0.16)] md:p-5">
			<div className="mb-4 flex items-center gap-3">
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

			<div className="overflow-hidden rounded-xl border border-purple-400/20 bg-black">
				<iframe
					className="block w-full"
					height="220"
					src="https://www.youtube.com/embed/videoseries?list=PLasCo4J0LvvE"
					title="My Soundtrack — YouTube playlist"
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
					allowFullScreen
					loading="lazy"
					referrerPolicy="strict-origin-when-cross-origin"
				/>
			</div>
		</div>
	);
};

export default Card;
