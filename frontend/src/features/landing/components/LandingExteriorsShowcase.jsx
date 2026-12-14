// frontend/src/features/landing/components/LandingExteriorsShowcase.jsx
import React, { useState } from "react";
import { ArrowRight, Building2, Compass, MapPin, Sparkles } from "lucide-react";
import { SHOWCASE_MEDIA } from "../../../utils/media.js";
import { ResilientImage } from "../../../components/common/ResilientImage.jsx";

const TOWERS = [
	{
		id: "A",
		code: "Tower A",
		name: "Grand Atrium & Flagships",
		summary:
			"Signature double-height corner storefronts framing the central marble concourse with high daily pedestrian footfall.",
		highlights: ["6.4m Retail Frontage", "Central Sky-Lit Concourse", "VIP Drop-Off Plaza"],
		image: SHOWCASE_MEDIA.exteriors.towerA,
		badge: "Flagship Retail Hub",
	},
	{
		id: "B",
		code: "Tower B",
		name: "East Promenade Gallery",
		summary:
			"Street-facing boulevard retail with 16mm acoustic low-iron glazing, generous sidewalk exposure, and seamless transit access.",
		highlights: ["Direct Boulevard Access", "High-Visibility Signage", "24/7 Perimeter Security"],
		image: SHOWCASE_MEDIA.exteriors.towerB,
		badge: "Boulevard Retail",
	},
	{
		id: "C",
		code: "Pavilion C",
		name: "Culinary & Leisure Terrace",
		summary:
			"Dedicated hospitality wing engineered with high-capacity exhaust risers, 65 kW power feeds, and sunlit terrace dining.",
		highlights: ["65 kW MEP Capacity", "Dedicated Grease & Exhaust", "Atrium Terrace Seating"],
		image: SHOWCASE_MEDIA.exteriors.pavilionC,
		badge: "Hospitality & Dining",
	},
	{
		id: "D",
		code: "Annex D",
		name: "Corporate & Executive Suites",
		summary:
			"Sound-insulated upper-level office floorplates designed for multinational headquarters, embassies, and advisory firms.",
		highlights: ["Column-Free Floorplates", "Redundant Dual Fiber", "Dedicated Express Lifts"],
		image: SHOWCASE_MEDIA.exteriors.annexD,
		badge: "Grade-A Offices",
	},
];

export function LandingExteriorsShowcase({ onExploreBuilding }) {
	const [activeTowerId, setActiveTowerId] = useState(TOWERS[0].id);
	const activeTower = TOWERS.find((t) => t.id === activeTowerId) || TOWERS[0];

	return (
		<section
			id="about"
			aria-labelledby="architecture-heading"
			className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
		>
			<div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
				<div className="max-w-2xl">
					<span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0284c7]">
						<Compass className="h-3.5 w-3.5" aria-hidden="true" />
						Architectural Destinations
					</span>
					<h2
						id="architecture-heading"
						className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#023270] sm:text-4xl"
					>
						Four Interconnected Buildings. One Landmark Address.
					</h2>
				</div>
				<p className="max-w-md text-sm leading-relaxed text-text-secondary">
					Explore each wing of the Edifice Lord campus—purpose-built around
					sunlit pedestrian boulevards, landscaped plazas, and curtain-wall
					glass towers.
				</p>
			</div>

			<div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-stretch">
				{/* Primary Large Architectural Exterior Frame */}
				<div className="group relative min-h-[340px] overflow-hidden rounded-3xl border border-primary-100 bg-slate-900 shadow-soft-xl sm:min-h-[440px]">
					<ResilientImage
						src={activeTower.image}
						alt={`${activeTower.code} — ${activeTower.name}`}
						fallbackTitle={activeTower.name}
						className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
					/>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#01142e]/85 via-[#01142e]/20 to-transparent"
					/>

					<div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#023270] shadow-soft">
						<Sparkles className="h-3.5 w-3.5 text-[#0da6f2]" aria-hidden="true" />
						<span>{activeTower.badge}</span>
					</div>

					<div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
						<div className="flex items-center gap-2 text-xs font-semibold text-[#bae6fd]">
							<MapPin className="h-3.5 w-3.5 text-[#0da6f2]" aria-hidden="true" />
							<span>{activeTower.code} · Bole Commercial Corridor</span>
						</div>
						<h3 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
							{activeTower.name}
						</h3>
						<p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-200">
							{activeTower.summary}
						</p>

						<div className="mt-4 flex flex-wrap gap-2">
							{activeTower.highlights.map((h) => (
								<span
									key={h}
									className="rounded-full border border-white/25 bg-[#02132b]/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-md"
								>
									{h}
								</span>
							))}
						</div>
					</div>
				</div>

				{/* Interactive Tower Selector Column */}
				<div className="flex flex-col justify-between gap-3">
					<div className="space-y-3">
						{TOWERS.map((tower) => {
							const selected = tower.id === activeTower.id;
							return (
								<button
									key={tower.id}
									type="button"
									onClick={() => setActiveTowerId(tower.id)}
									aria-pressed={selected}
									className={`group flex w-full cursor-pointer items-center gap-4 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
										selected
											? "border-[#0da6f2] bg-surface shadow-soft-xl ring-1 ring-[#0da6f2]/30"
											: "border-primary-100/90 bg-surface/80 hover:border-primary-200 hover:bg-surface hover:shadow-soft"
									}`}
								>
									<div className="h-18 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-900">
										<ResilientImage
											src={tower.image}
											alt=""
											fallbackTitle={tower.code}
											className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
										/>
									</div>

									<div className="min-w-0 flex-1">
										<div className="flex items-center justify-between gap-2">
											<span className="font-mono text-xs font-bold text-[#0284c7]">
												{tower.code}
											</span>
											<Building2
												className={`h-4 w-4 shrink-0 transition-colors ${
													selected ? "text-[#0da6f2]" : "text-slate-300"
												}`}
												aria-hidden="true"
											/>
										</div>
										<h4 className="mt-0.5 truncate font-display text-base font-bold text-[#023270]">
											{tower.name}
										</h4>
										<p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-text-secondary">
											{tower.summary}
										</p>
									</div>
								</button>
							);
						})}
					</div>

					<button
						type="button"
						onClick={() => onExploreBuilding && onExploreBuilding()}
						className="btn-brand mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold"
					>
						<span>Browse Available Units Across All Towers</span>
						<ArrowRight className="h-4 w-4" aria-hidden="true" />
					</button>
				</div>
			</div>
		</section>
	);
}
