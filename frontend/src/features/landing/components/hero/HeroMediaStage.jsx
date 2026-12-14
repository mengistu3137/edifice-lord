// frontend/src/features/landing/components/hero/HeroMediaStage.jsx
import React, { useEffect, useRef, useState } from "react";
import { ResilientImage } from "../../../../components/common/ResilientImage.jsx";

const FallbackBackdrop = () => (
	<div className="h-full w-full bg-gradient-to-br from-[#023270] via-[#02132b] to-[#01142e]" />
);

/**
 * Full-bleed architectural media canvas.
 * - Renders a verified architectural poster immediately so transitions never flash black.
 * - Crossfades smoothly into the active HTML5 drone video once frames are ready.
 * - Plays only one video at a time (muted + playsInline) and pauses all others.
 * - Notifies parent on video end (`onVideoEnded`) and load failure (`onVideoError`)
 *   so the hero continuously cycles across all available architectural drone clips.
 * - Respects prefers-reduced-motion and offline/error fallbacks.
 */
export function HeroMediaStage({
	slides,
	activeId,
	nextVideoId = null,
	isPaused,
	reduceMotion,
	failedIds = {},
	onVideoEnded,
	onVideoError,
}) {
	const videoRefs = useRef({});
	const prevActiveIdRef = useRef(null);
	const [ready, setReady] = useState({});

	useEffect(() => {
		const isNewActive = prevActiveIdRef.current !== activeId;
		prevActiveIdRef.current = activeId;

		slides.forEach((slide) => {
			if (slide.type !== "video") return;
			const video = videoRefs.current[slide.id];
			if (!video) return;

			const shouldPlay =
				slide.id === activeId &&
				!isPaused &&
				!reduceMotion &&
				!failedIds[slide.id];

			if (shouldPlay) {
				video.muted = true;
				if (isNewActive || video.ended) {
					try {
						video.currentTime = 0;
					} catch {
						// Ignore seek errors before metadata is loaded
					}
				}
				const attempt = video.play();
				if (attempt && typeof attempt.catch === "function") {
					attempt.catch(() => {});
				}
			} else {
				video.pause();
			}
		});
	}, [slides, activeId, isPaused, reduceMotion, failedIds]);

	const handleEnded = (slideId) => {
		if (slideId !== activeId || isPaused || reduceMotion) return;

		const playableOthers = slides.some(
			(s) => s.type === "video" && s.id !== slideId && !failedIds[s.id],
		);

		if (!playableOthers) {
			const video = videoRefs.current[slideId];
			if (video) {
				video.currentTime = 0;
				const attempt = video.play();
				if (attempt && typeof attempt.catch === "function") {
					attempt.catch(() => {});
				}
			}
			return;
		}

		onVideoEnded?.(slideId);
	};

	return (
		<div
			className="absolute inset-0 overflow-hidden bg-[#0a2346]"
			aria-hidden="true"
		>
			{slides.map((slide) => {
				const active = slide.id === activeId;
				const isNextVideo = slide.id === nextVideoId;
				const videoAllowed =
					slide.type === "video" &&
					Boolean(slide.src) &&
					!failedIds[slide.id] &&
					!reduceMotion;
				const videoVisible = videoAllowed && Boolean(ready[slide.id]);

				return (
					<div
						key={slide.id}
						className={`absolute inset-0 ${
							reduceMotion
								? ""
								: "transition-opacity duration-1000 ease-in-out"
						} ${active ? "z-10 opacity-100" : "z-0 pointer-events-none opacity-0"}`}
					>
						{/* Instant architectural backdrop (always present behind video) */}
						<div
							className={`absolute inset-0 ${
								reduceMotion
									? ""
									: "transition-transform duration-[1400ms] ease-out"
							} ${active ? "scale-100" : "scale-[1.04]"}`}
						>
							{slide.type === "video" ? (
								slide.poster ? (
									<ResilientImage
										src={slide.poster}
										alt=""
										loading={active || isNextVideo ? "eager" : "lazy"}
										fallbackTitle={slide.label}
										className="h-full w-full object-cover brightness-[1.12] contrast-[1.06] saturate-[1.08]"
									/>
								) : (
									<FallbackBackdrop />
								)
							) : (
								<ResilientImage
									src={slide.src}
									alt={slide.alt || ""}
									loading={active ? "eager" : "lazy"}
									fallbackTitle={slide.label}
									className="h-full w-full object-cover brightness-[1.06] contrast-[1.04]"
								/>
							)}
						</div>

						{/* Streaming drone video layer (crossfades in once playable) */}
						{videoAllowed && (
							<video
								ref={(el) => {
									videoRefs.current[slide.id] = el;
								}}
								src={slide.src}
								poster={slide.poster || undefined}
								autoPlay={active && !isPaused && !reduceMotion}
								muted
								playsInline
								tabIndex={-1}
								preload={active || isNextVideo ? "auto" : "metadata"}
								onCanPlay={() =>
									setReady((prev) =>
										prev[slide.id] ? prev : { ...prev, [slide.id]: true },
									)
								}
								onEnded={() => handleEnded(slide.id)}
								onError={() => onVideoError?.(slide.id)}
								className={`relative h-full w-full object-cover brightness-[1.12] contrast-[1.06] saturate-[1.08] ${
									reduceMotion
										? ""
										: "transition-opacity duration-700 ease-out"
								} ${videoVisible ? "opacity-100" : "opacity-0"}`}
							/>
						)}
					</div>
				);
			})}
		</div>
	);
}
