// frontend/src/features/landing/components/LandingHeroShowcase.jsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
	ArrowRight,
	CalendarCheck,
	Film,
	Image as ImageIcon,
	Pause,
	Play,
} from "lucide-react";
import { HERO_VIDEOS, getUnitCardImage } from "../../../utils/media.js";
import { ResilientImage } from "../../../components/common/ResilientImage.jsx";
import { HeroMediaStage } from "./hero/HeroMediaStage.jsx";

const SCROLL_OFFSET = 88;

export function LandingHeroShowcase({
	activeUnit,
	onScheduleInspection,
}) {
	const [activeSlide, setActiveSlide] = useState(HERO_VIDEOS[0].id);
	const [isPaused, setIsPaused] = useState(false);
	const [reduceMotion, setReduceMotion] = useState(false);
	const [failedVideoIds, setFailedVideoIds] = useState({});
	const lastUnitId = useRef(null);

	/* Respect OS reduced-motion preference */
	useEffect(() => {
		const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
		if (!query) return undefined;
		const sync = () => setReduceMotion(query.matches);
		sync();
		query.addEventListener?.("change", sync);
		return () => query.removeEventListener?.("change", sync);
	}, []);

	/* Selecting a different unit from the vacancy gallery previews its interior */
	useEffect(() => {
		const id = activeUnit?.id ?? null;
		if (
			lastUnitId.current !== null &&
			id !== null &&
			id !== lastUnitId.current
		) {
			setActiveSlide("space");
		}
		lastUnitId.current = id;
	}, [activeUnit?.id]);

	const slides = useMemo(() => {
		const videos = HERO_VIDEOS.map((v) => ({
			id: v.id,
			label: v.label,
			tag: v.tag,
			caption: v.caption,
			type: "video",
			src: v.src,
			poster: v.poster,
		}));

		const space = activeUnit
			? [
				{
					id: "space",
					label: `Space ${activeUnit.unitNumber}`,
					tag: activeUnit.unitType,
					caption: `${activeUnit.buildingName} · ${activeUnit.specs.areaSqm} m²`,
					type: "image",
					src: getUnitCardImage(activeUnit.unitType, activeUnit.id),
					poster: getUnitCardImage(activeUnit.unitType, activeUnit.id),
					alt: `${activeUnit.unitNumber}, ${activeUnit.unitType}, ready to lease`,
				},
			]
			: [];

		return [...videos, ...space];
	}, [activeUnit]);

	const videoSlides = useMemo(
		() => slides.filter((s) => s.type === "video"),
		[slides],
	);

	const findNextPlayableVideoId = useCallback(
		(fromId, failedMap) => {
			if (!videoSlides.length) return null;
			const startIdx = videoSlides.findIndex((v) => v.id === fromId);
			const baseIdx = startIdx === -1 ? 0 : startIdx;
			for (let step = 1; step <= videoSlides.length; step++) {
				const candidate = videoSlides[(baseIdx + step) % videoSlides.length];
				if (!failedMap[candidate.id]) {
					return candidate.id;
				}
			}
			return null;
		},
		[videoSlides],
	);

	const nextVideoId = useMemo(
		() => findNextPlayableVideoId(activeSlide, failedVideoIds),
		[findNextPlayableVideoId, activeSlide, failedVideoIds],
	);

	const handleVideoEnded = useCallback(
		(endedId) => {
			const nextId = findNextPlayableVideoId(endedId, failedVideoIds);
			if (nextId && nextId !== endedId) {
				setActiveSlide(nextId);
			}
		},
		[findNextPlayableVideoId, failedVideoIds],
	);

	const handleVideoError = useCallback(
		(failedId) => {
			setFailedVideoIds((prev) => {
				if (prev[failedId]) return prev;
				const updated = { ...prev, [failedId]: true };
				setActiveSlide((current) => {
					if (current !== failedId) return current;
					return findNextPlayableVideoId(failedId, updated) ?? current;
				});
				return updated;
			});
		},
		[findNextPlayableVideoId],
	);

	if (!activeUnit) return null;

	const currentSlide = slides.find((s) => s.id === activeSlide) || slides[0];
	const activeIsVideo = currentSlide?.type === "video";

	const exploreSpaces = () => {
		const el = document.getElementById("available-units");
		if (!el) return;
		const top =
			el.getBoundingClientRect().top + window.pageYOffset - SCROLL_OFFSET;
		window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
	};

	return (
		<section
			id="spatial-tour"
			aria-label="Edifice Lord commercial architecture showcase"
			className="relative isolate overflow-hidden bg-[#0a2346] text-white min-h-[78svh] lg:min-h-[min(880px,calc(100svh_-_4.25rem))]"
		>
			{/* Full-bleed Architectural Drone & Space Stage */}
			<HeroMediaStage
				slides={slides}
				activeId={activeSlide}
				nextVideoId={nextVideoId}
				isPaused={isPaused}
				reduceMotion={reduceMotion}
				failedIds={failedVideoIds}
				onVideoEnded={handleVideoEnded}
				onVideoError={handleVideoError}
			/>

			{/* Subtle edge-only gradients so the architecture stays bright and unobstructed */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-[#01142e]/62 via-[#02132b]/18 to-transparent max-lg:from-[#01142e]/65 max-lg:via-[#02132b]/25"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#01142e]/52 via-[#02132b]/18 to-transparent"
			/>

			{/* Spacious Architectural Stage Container */}
			<div className="relative z-20 mx-auto flex min-h-[inherit] max-w-7xl flex-col justify-between gap-12 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
				{/* Top-Right Scene Indicator Only */}
				<div className="flex items-center justify-end">
					<div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#02132b]/45 px-3.5 py-1.5 text-xs text-white backdrop-blur-xl">
						<span
							aria-hidden="true"
							className={`h-2 w-2 rounded-full ${activeIsVideo && !isPaused && !reduceMotion
									? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
									: "bg-[#0da6f2]"
								}`}
						/>
						<span className="font-semibold">{currentSlide.label}</span>
					</div>
				</div>

				{/* Bottom Editorial Headline & Media Dock (Leaves center & upper stage open) */}
				<div className="space-y-7 pt-16 sm:pt-24 lg:pt-32">
					<div className="max-w-xl">


						<h1 className="mt-2.5 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white drop-shadow-[0_2px_20px_rgba(1,14,34,0.68)] sm:text-5xl lg:text-[3.5rem]">
							Architectural Scale for{" "}
							<span className="bg-gradient-to-r from-[#bae6fd] via-[#38bdf8] to-white bg-clip-text text-transparent">
								Ambitious Commerce.
							</span>
						</h1>

						<p className="mt-3.5 max-w-md text-sm font-medium leading-relaxed text-slate-100 drop-shadow-[0_1px_12px_rgba(1,14,34,0.85)] sm:text-base">
							Flagship retail frontages and executive corporate suites in a
							landmark smart complex.
						</p>

						<div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
							<button
								type="button"
								onClick={exploreSpaces}
								className="btn-accent inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold"
							>
								<span>Explore Spaces</span>
								<ArrowRight className="h-4 w-4" aria-hidden="true" />
							</button>

							<button
								type="button"
								onClick={() =>
									onScheduleInspection && onScheduleInspection(activeUnit)
								}
								className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/35 bg-[#02132b]/40 px-6 py-3.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)] backdrop-blur-md transition-colors hover:bg-[#02132b]/60"
							>
								<CalendarCheck
									className="h-4 w-4 text-[#0da6f2]"
									aria-hidden="true"
								/>
								<span>Schedule a Visit</span>
							</button>
						</div>
					</div>

					{/* Compact Fluent Media Switcher Dock */}
					<div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hidden">
						<div
							role="group"
							aria-label="Select architectural view"
							className="flex items-center gap-1.5 rounded-2xl border border-white/25 bg-[#02132b]/48 p-1.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] backdrop-blur-2xl"
						>
							{slides.map((slide, index) => {
								const selected = slide.id === activeSlide;
								return (
									<button
										key={slide.id}
										type="button"
										onClick={() => {
											setActiveSlide(slide.id);
											if (slide.type === "video") setIsPaused(false);
										}}
										aria-pressed={selected}
										className={`group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left transition-all duration-200 ${selected
												? "bg-white text-[#02132b] shadow-soft"
												: "text-slate-100 hover:bg-white/15 hover:text-white"
											}`}
									>
										<span className="relative hidden h-7 w-11 shrink-0 overflow-hidden rounded-lg bg-slate-900 sm:block">
											<ResilientImage
												src={slide.poster || slide.src}
												alt=""
												fallbackTitle={slide.label}
												className="h-full w-full object-cover"
											/>
											<span
												aria-hidden="true"
												className="absolute bottom-0.5 right-0.5 rounded bg-[#01142e]/80 p-0.5 text-white"
											>
												{slide.type === "video" ? (
													<Film className="h-2.5 w-2.5 text-[#0da6f2]" />
												) : (
													<ImageIcon className="h-2.5 w-2.5 text-emerald-400" />
												)}
											</span>
										</span>

										<span className="flex flex-col pr-1">
											<span className="flex items-center gap-1.5 text-xs font-bold leading-tight">
												<span
													className={`font-mono text-[10px] tabular-nums ${selected ? "text-[#0284c7]" : "text-slate-300"
														}`}
												>
													0{index + 1}
												</span>
												<span>{slide.label}</span>
											</span>
										</span>
									</button>
								);
							})}
						</div>

						{activeIsVideo && !reduceMotion && (
							<button
								type="button"
								onClick={() => setIsPaused((p) => !p)}
								aria-label={
									isPaused ? "Play drone video" : "Pause drone video"
								}
								title={isPaused ? "Play drone video" : "Pause drone video"}
								className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-white/25 bg-[#02132b]/48 text-white backdrop-blur-2xl transition-colors hover:bg-white/15"
							>
								{isPaused ? (
									<Play className="h-4 w-4 text-[#0da6f2]" aria-hidden="true" />
								) : (
									<Pause className="h-4 w-4" aria-hidden="true" />
								)}
							</button>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
