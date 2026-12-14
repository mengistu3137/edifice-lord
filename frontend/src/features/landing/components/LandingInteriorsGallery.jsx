// frontend/src/features/landing/components/LandingInteriorsGallery.jsx
import React from "react";
import { SHOWCASE_MEDIA } from "../../../utils/media.js";
import { ResilientImage } from "../../../components/common/ResilientImage.jsx";

const GALLERY_ITEMS = [
	{
		id: "atrium",
		title: "Central Marble Concourse",
		subtitle: "Multi-level retail circulation & natural skylight",
		src: SHOWCASE_MEDIA.interiors.grandAtrium,
		span: "md:col-span-2 md:row-span-2",
		aspect: "aspect-[16/10] md:aspect-auto md:h-full",
	},
	{
		id: "skyline",
		title: "Curtain-Wall Glass Elevations",
		subtitle: "Architectural daylight across all four towers",
		src: SHOWCASE_MEDIA.exteriors.skylineHero,
		span: "",
		aspect: "aspect-[16/10]",
	},
	{
		id: "plaza",
		title: "Landscaped Campus Promenade",
		subtitle: "Pedestrian-friendly plazas & skybridge links",
		src: SHOWCASE_MEDIA.exteriors.plazaAerial,
		span: "",
		aspect: "aspect-[16/10]",
	},
	{
		id: "concourse",
		title: "Atrium Escalator Galleries",
		subtitle: "Seamless vertical access across retail floors",
		src: SHOWCASE_MEDIA.interiors.mallConcourse,
		span: "",
		aspect: "aspect-[16/10]",
	},
	{
		id: "shell",
		title: "High-Ceiling Column Halls",
		subtitle: "Adaptable commercial footprints ready to brand",
		src: SHOWCASE_MEDIA.interiors.columnHall,
		span: "",
		aspect: "aspect-[16/10]",
	},
];

export function LandingInteriorsGallery() {
	return (
		<section
			aria-labelledby="gallery-heading"
			className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
		>
			<div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
				<div className="max-w-2xl">
					<span className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
						Visual Gallery
					</span>
					<h2
						id="gallery-heading"
						className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#023270] sm:text-4xl"
					>
						Inside &amp; Around Edifice Lord
					</h2>
				</div>
				<p className="max-w-md text-sm leading-relaxed text-text-secondary">
					Every exterior facade, atrium gallery, and leasable interior shell is
					crafted to elevate tenant presence and visitor comfort.
				</p>
			</div>

			<div className="mt-9 grid gap-4 md:grid-cols-4 md:grid-rows-2">
				{GALLERY_ITEMS.map((item) => (
					<figure
						key={item.id}
						className={`group relative overflow-hidden rounded-2xl border border-primary-100 bg-slate-900 shadow-soft ${item.span} ${item.aspect}`}
					>
						<ResilientImage
							src={item.src}
							alt={item.title}
							fallbackTitle={item.title}
							className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
						/>
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#01142e]/80 via-[#01142e]/15 to-transparent"
						/>
						<figcaption className="absolute inset-x-0 bottom-0 p-4 text-white">
							<div className="font-display text-sm font-bold sm:text-base">
								{item.title}
							</div>
							<div className="mt-0.5 text-xs text-slate-200">
								{item.subtitle}
							</div>
						</figcaption>
					</figure>
				))}
			</div>
		</section>
	);
}
