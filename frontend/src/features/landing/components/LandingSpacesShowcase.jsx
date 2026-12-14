// frontend/src/features/landing/components/LandingSpacesShowcase.jsx
import React from "react";
import {
	ArrowRight,
	ArrowUpRight,
	Check,
	Maximize2,
	MapPin,
	Sparkles,
} from "lucide-react";
import { formatCurrency } from "../../../lib/formatters.js";
import { SHOWCASE_MEDIA, getUnitCardImage } from "../../../utils/media.js";
import { ResilientImage } from "../../../components/common/ResilientImage.jsx";

const SPACE_CHAPTERS = [
	{
		id: "retail",
		eyebrow: "Retail & Flagship Storefronts",
		title: "High-Exposure Frontages Built for Luxury & Everyday Commerce.",
		description:
			"Position your brand along double-height marble concourses and sunlit street promenades. Floor-to-ceiling low-iron glass invites effortless visibility across every level.",
		bullets: [
			"4.8m to 6.4m slab-to-soffit clearance",
			"16mm acoustic tempered glass storefronts",
			"Direct access from basement & plaza parking",
		],
		image: SHOWCASE_MEDIA.interiors.grandAtrium,
		imageAlt: "Multi-level marble shopping mall atrium with glass balustrades",
		caption: "Grand Atrium Central Concourse · Levels GF–L02",
	},
	{
		id: "offices",
		eyebrow: "Executive Office Suites",
		title: "Acoustic Calm and Architectural Light for Modern Teams.",
		description:
			"Upper-tower corporate suites combine unobstructed city panoramas with modular glass partitions, chilled-water climate zones, and redundant enterprise fiber risers.",
		bullets: [
			"Flexible floorplates from 120 m² to 380+ m²",
			"Synchronized 100% diesel backup power",
			"Dedicated executive lobby & smart access control",
		],
		image: SHOWCASE_MEDIA.interiors.executiveOffice,
		imageAlt: "Modern glass-partitioned executive office corridor and lounge",
		caption: "Annex D Executive Floorplates · Levels L04–L08",
	},
	{
		id: "shells",
		eyebrow: "Ready-to-Fit-Out Commercial Shells",
		title: "Tailor Every Square Meter with Rent Abatement Support.",
		description:
			"Receive crisp, structural white-box or column-free floorplates backed by our CapEx Rent Abatement Ledger—crediting verified tenant improvements directly against monthly rent.",
		bullets: [
			"Pre-stubbed chilled water & 3-phase busbars",
			"Transparent CapEx abatement tracking",
			"On-site MEP engineering sign-off",
		],
		image: SHOWCASE_MEDIA.interiors.steelFloor,
		imageAlt: "Sunlit commercial building shell with row of windows and structural beams",
		caption: "Custom Fit-Out Ready Shell · Flexible Zoning",
	},
];

export function LandingSpacesShowcase({
	featuredUnits = [],
	currency = "ETB",
	onInspectUnit,
	onLeaseRequest,
	onExploreAll,
}) {
	const spotlightUnits = featuredUnits.slice(0, 3);

	return (
		<section
			aria-labelledby="spaces-showcase-heading"
			className="border-y border-primary-100/70 bg-background-muted/65 py-16 lg:py-20"
		>
			<div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
				{/* Editorial Section Header */}
				<div className="mx-auto max-w-2xl text-center">
					<span className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
						Commercial Environments
					</span>
					<h2
						id="spaces-showcase-heading"
						className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#023270] sm:text-4xl"
					>
						Spaces Tailored to Every Stage of Enterprise Growth
					</h2>
					<p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
						From flagship street-level showrooms to quiet top-floor executive
						headquarters, every environment is engineered for day-one readiness.
					</p>
				</div>

				{/* Alternating Editorial Showcase Rows */}
				<div className="space-y-16 lg:space-y-20">
					{SPACE_CHAPTERS.map((chapter, index) => {
						const reverse = index % 2 === 1;
						return (
							<div
								key={chapter.id}
								className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
							>
								<div className={reverse ? "lg:order-2" : ""}>
									<div className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-primary-100 bg-slate-900 shadow-soft-xl">
										<ResilientImage
											src={chapter.image}
											alt={chapter.imageAlt}
											fallbackTitle={chapter.eyebrow}
											className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
										/>
										<div
											aria-hidden="true"
											className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#01142e]/75 to-transparent"
										/>
										<p className="absolute bottom-4 left-5 rounded-full border border-white/20 bg-[#02132b]/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
											{chapter.caption}
										</p>
									</div>
								</div>

								<div className={reverse ? "lg:order-1" : ""}>
									<span className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
										{chapter.eyebrow}
									</span>
									<h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#023270] sm:text-3xl">
										{chapter.title}
									</h3>
									<p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
										{chapter.description}
									</p>

									<ul className="mt-5 space-y-2.5">
										{chapter.bullets.map((bullet) => (
											<li
												key={bullet}
												className="flex items-center gap-2.5 text-sm font-medium text-text-primary"
											>
												<span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0da6f2]/15 text-[#0284c7]">
													<Check className="h-3.5 w-3.5" aria-hidden="true" />
												</span>
												<span>{bullet}</span>
											</li>
										))}
									</ul>

									<button
										type="button"
										onClick={() => onExploreAll && onExploreAll()}
										className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-[#023270] transition-colors hover:text-[#0da6f2]"
									>
										<span>View matching available spaces</span>
										<ArrowRight className="h-4 w-4" aria-hidden="true" />
									</button>
								</div>
							</div>
						);
					})}
				</div>

				{/* Featured Rental Units Spotlight (Moved cleanly out of the hero) */}
				{spotlightUnits.length > 0 && (
					<div className="space-y-6 border-t border-primary-200/70 pt-14">
						<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
							<div>
								<span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0284c7]">
									<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
									Curated Opportunities
								</span>
								<h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#023270] sm:text-3xl">
									Featured Spaces Ready for Immediate Lease
								</h3>
							</div>
							<button
								type="button"
								onClick={() => onExploreAll && onExploreAll()}
								className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#0284c7] hover:underline"
							>
								<span>Explore full directory</span>
								<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
							</button>
						</div>

						<div className="grid gap-6 md:grid-cols-3">
							{spotlightUnits.map((unit) => (
								<article
									key={unit.id}
									className="group flex flex-col overflow-hidden rounded-2xl border border-primary-100 bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-xl"
								>
									<div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
										<ResilientImage
											src={getUnitCardImage(unit.unitType, unit.id)}
											alt={`${unit.unitNumber} ${unit.unitType}`}
											fallbackTitle={unit.unitNumber}
											className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
										/>
										<div
											aria-hidden="true"
											className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent"
										/>
										<span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[11px] font-bold text-[#023270] shadow-soft">
											{unit.unitNumber} · {unit.floor}
										</span>
										<button
											type="button"
											onClick={() => onInspectUnit && onInspectUnit(unit)}
											className="absolute bottom-3 right-3 inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#023270] shadow-soft transition-colors hover:bg-white"
										>
											<span>Preview</span>
											<ArrowUpRight
												className="h-3.5 w-3.5 text-[#0da6f2]"
												aria-hidden="true"
											/>
										</button>
									</div>

									<div className="flex flex-1 flex-col p-5">
										<span className="text-xs font-semibold text-[#0284c7]">
											{unit.unitType}
										</span>
										<h4 className="mt-1 line-clamp-1 font-display text-lg font-bold text-[#023270]">
											{unit.headline}
										</h4>
										<p className="mt-1 flex items-center gap-1.5 text-xs text-text-secondary">
											<MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
											<span className="truncate">
												{unit.buildingName} · {unit.wing} Wing
											</span>
										</p>

										<div className="mt-4 flex items-center justify-between border-t border-primary-100 pt-3.5">
											<div className="flex items-center gap-1.5 text-xs font-semibold text-[#023270]">
												<Maximize2
													className="h-3.5 w-3.5 text-[#0da6f2]"
													aria-hidden="true"
												/>
												<span>{unit.specs.areaSqm} m²</span>
											</div>
											<span className="font-display text-base font-bold text-[#023270]">
												{unit.isPoa
													? "Price on Application"
													: `${formatCurrency(unit.monthlyRentEtb, currency)} / mo`}
											</span>
										</div>

										<button
											type="button"
											onClick={() => onLeaseRequest && onLeaseRequest(unit)}
											className="btn-accent mt-4 w-full rounded-xl py-2.5 text-xs font-bold"
										>
											Apply for Lease
										</button>
									</div>
								</article>
							))}
						</div>
					</div>
				)}
			</div>
		</section>
	);
}
