// frontend/src/features/landing/components/LandingVacancyGallery.jsx
import React, { memo, useEffect, useRef, useState } from "react";
import {
	ArrowUpRight,
	Building2,
	ChevronDown,
	ChevronLeft,
	ChevronRight,
	Lock,
	Maximize2,
	MapPin,
	MoveVertical,
	RotateCcw,
	Send,
	SlidersHorizontal,
	X,
	Zap,
} from "lucide-react";
import { formatEtb, formatNumber } from "../../../lib/formatters.js";
import { getUnitCardImage } from "../../../utils/media.js";
import { ResilientImage } from "../../../components/common/ResilientImage.jsx";
import { mallEngine } from "../../../services/mallDataEngine.js";

const PAGE_SIZE = 9;
const SCROLL_OFFSET = 88; // sticky header + breathing room

const FLOORS = [
	{ value: "ALL", label: "All Floors" },
	{ value: "B1", label: "Basement B1" },
	{ value: "GF", label: "Ground Floor (GF)" },
	{ value: "L01", label: "Level 01" },
	{ value: "L02", label: "Level 02" },
	{ value: "L03", label: "Level 03" },
	{ value: "L04", label: "Level 04" },
	{ value: "L05", label: "Level 05" },
	{ value: "L06", label: "Level 06" },
	{ value: "L07", label: "Level 07" },
	{ value: "L08", label: "Level 08" },
];

const WINGS = ["ALL", "North", "South", "East", "West", "Central"];

const UNIT_TYPES = [
	"ALL",
	"Retail Shop",
	"Anchor Store",
	"Office Suite",
	"Kiosk",
	"Food Court",
];

const SIZE_PRESETS = [
	{ id: "ALL", label: "Any Size", min: 0, max: 10000 },
	{ id: "SM", label: "< 50 m²", min: 0, max: 49 },
	{ id: "MD", label: "50 – 150 m²", min: 50, max: 150 },
	{ id: "LG", label: "150 – 350 m²", min: 151, max: 350 },
	{ id: "XL", label: "350+ m²", min: 351, max: 10000 },
];

/* ── Filter select with a real, accessible label ── */
function FilterSelect({ label, value, onChange, children }) {
	return (
		<label className="relative block min-w-[9.5rem] flex-1 sm:flex-none">
			<span className="sr-only">{label}</span>
			<select
				value={value}
				onChange={onChange}
				className="w-full cursor-pointer appearance-none rounded-xl border border-primary-100 bg-surface py-2.5 pl-3.5 pr-9 text-[13px] font-semibold text-text-primary transition-colors hover:border-primary-300 focus:border-[#0da6f2] focus:outline-none"
			>
				{children}
			</select>
			<ChevronDown
				className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
				aria-hidden="true"
			/>
		</label>
	);
}

/* ── Spec cell inside a card ── */
function Spec({ icon: Icon, value, label }) {
	return (
		<div className="flex flex-col gap-0.5 px-3 first:pl-0 last:pr-0">
			<span className="flex items-center gap-1.5 text-[11px] text-text-secondary">
				<Icon className="h-3.5 w-3.5 text-[#0da6f2]" aria-hidden="true" />
				{label}
			</span>
			<span className="text-sm font-bold tabular-nums text-[#023270]">
				{value}
			</span>
		</div>
	);
}

const VacancyCard = memo(function VacancyCard({
	unit,
	currency = "ETB",
	onInspectUnit,
	onLeaseRequest,
	onTelegramInquiry,
}) {
	return (
		<article
			aria-label={`${unit.unitNumber}, ${unit.unitType}`}
			className="group flex flex-col overflow-hidden rounded-2xl border border-primary-100 bg-surface shadow-soft transition-shadow duration-300 hover:shadow-soft-xl"
		>
			{/* Media */}
			<div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-900">
				<ResilientImage
					src={getUnitCardImage(unit.unitType, unit.id)}
					alt={`${unit.unitNumber} ${unit.unitType}`}
					fallbackTitle={`${unit.unitNumber} · ${unit.unitType}`}
					className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]"
				/>
				<div
					className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent"
					aria-hidden="true"
				/>

				<div className="absolute left-3 top-3 flex items-center gap-1.5">
					<span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#023270] shadow-soft">
						<span
							className="h-1.5 w-1.5 rounded-full bg-emerald-500"
							aria-hidden="true"
						/>
						Available
					</span>
					<span className="rounded-full bg-[#02132b]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
						{unit.floor}
					</span>
				</div>

				<button
					type="button"
					onClick={() => onInspectUnit(unit)}
					className="absolute bottom-3 right-3 inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#023270] shadow-soft transition-colors hover:bg-white"
				>
					<span>View in 3D</span>
					<ArrowUpRight
						className="h-3.5 w-3.5 text-[#0da6f2]"
						aria-hidden="true"
					/>
				</button>
			</div>

			{/* Body */}
			<div className="flex flex-1 flex-col p-5">
				<div className="flex items-center justify-between gap-3 text-xs">
					<span className="font-semibold text-[#0284c7]">{unit.unitType}</span>
					<span className="font-mono font-bold text-[#023270]">
						{unit.unitNumber}
					</span>
				</div>

				<h3 className="mt-1.5 line-clamp-2 font-display text-lg font-bold leading-snug text-[#023270]">
					{unit.headline}
				</h3>

				<p className="mt-1.5 flex items-center gap-1.5 text-xs text-text-secondary">
					<MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
					<span className="truncate">
						{unit.buildingName} · {unit.wing} Wing
					</span>
				</p>

				<div className="mt-4 grid grid-cols-3 divide-x divide-primary-100 border-y border-primary-100 py-3">
					<Spec
						icon={Maximize2}
						label="Area"
						value={`${unit.specs.areaSqm} m²`}
					/>
					<Spec
						icon={MoveVertical}
						label="Ceiling"
						value={`${unit.specs.ceilingHeightMeters} m`}
					/>
					<Spec
						icon={Zap}
						label="Power"
						value={`${unit.specs.powerCapacityKw} kW`}
					/>
				</div>

				<div className="mt-auto pt-4">
					<div className="mb-3.5 min-h-[2.25rem]">
						{unit.isPoa ? (
							<span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
								<Lock className="h-3.5 w-3.5" aria-hidden="true" />
								Price on Application
							</span>
						) : (
							<p>
								<span className="font-display text-xl font-bold tabular-nums text-[#023270]">
									{formatEtb(unit.monthlyRentEtb, currency)}
								</span>
								<span className="ml-1 text-xs text-text-secondary">
									per month
								</span>
							</p>
						)}
					</div>

					<div className="grid grid-cols-[auto_1fr] gap-2">
						<button
							type="button"
							onClick={() => onTelegramInquiry(unit)}
							className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-primary-100 px-3.5 py-2.5 text-xs font-bold text-[#023270] transition-colors hover:bg-primary-50"
						>
							<Send className="h-3.5 w-3.5 text-[#0da6f2]" aria-hidden="true" />
							<span>Telegram</span>
						</button>
						<button
							type="button"
							onClick={() => onLeaseRequest(unit)}
							className="btn-accent inline-flex items-center justify-center rounded-xl px-3 py-2.5 text-xs font-bold"
						>
							Apply for Lease
						</button>
					</div>
				</div>
			</div>
		</article>
	);
});

function CardSkeleton() {
	return (
		<div
			className="overflow-hidden rounded-2xl border border-primary-100 bg-surface motion-safe:animate-pulse"
			aria-hidden="true"
		>
			<div className="aspect-[16/11] bg-primary-50" />
			<div className="space-y-3 p-5">
				<div className="h-3 w-1/3 rounded bg-primary-100" />
				<div className="h-5 w-3/4 rounded bg-primary-100" />
				<div className="h-3 w-1/2 rounded bg-primary-50" />
				<div className="h-12 rounded bg-primary-50" />
				<div className="h-10 rounded-xl bg-primary-100" />
			</div>
		</div>
	);
}

export function LandingVacancyGallery({
	currency = "ETB",
	onInspectUnit,
	onLeaseRequest,
	onTelegramInquiry,
}) {
	const [floor, setFloor] = useState("ALL");
	const [wing, setWing] = useState("ALL");
	const [unitType, setUnitType] = useState("ALL");
	const [sizePreset, setSizePreset] = useState("ALL");
	const [page, setPage] = useState(1);
	const [data, setData] = useState(null);

	const sectionRef = useRef(null);
	const isFirstPage = useRef(true);

	useEffect(() => {
		const preset =
			SIZE_PRESETS.find((p) => p.id === sizePreset) || SIZE_PRESETS[0];
		const res = mallEngine.queryUnits({
			vacantOnly: true,
			floor,
			wing,
			type: unitType,
			minSize: preset.min,
			maxSize: preset.max,
			page,
			limit: PAGE_SIZE,
		});
		setData(res);
	}, [floor, wing, unitType, sizePreset, page]);

	// Bring the grid back into view when the page changes (not on first load)
	useEffect(() => {
		if (isFirstPage.current) {
			isFirstPage.current = false;
			return;
		}
		const el = sectionRef.current;
		if (!el) return;
		const top =
			el.getBoundingClientRect().top + window.pageYOffset - SCROLL_OFFSET;
		const reduce = window.matchMedia?.(
			"(prefers-reduced-motion: reduce)",
		).matches;
		window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
	}, [page]);

	const preset =
		SIZE_PRESETS.find((p) => p.id === sizePreset) || SIZE_PRESETS[0];

	const activeFilters = [
		floor !== "ALL" && {
			key: "floor",
			label: FLOORS.find((f) => f.value === floor)?.label ?? floor,
			clear: () => setFloor("ALL"),
		},
		wing !== "ALL" && {
			key: "wing",
			label: `${wing} Wing`,
			clear: () => setWing("ALL"),
		},
		unitType !== "ALL" && {
			key: "type",
			label: unitType,
			clear: () => setUnitType("ALL"),
		},
		sizePreset !== "ALL" && {
			key: "size",
			label: preset.label,
			clear: () => setSizePreset("ALL"),
		},
	].filter(Boolean);

	const clearOne = (filter) => {
		filter.clear();
		setPage(1);
	};

	const resetAll = () => {
		setFloor("ALL");
		setWing("ALL");
		setUnitType("ALL");
		setSizePreset("ALL");
		setPage(1);
	};

	const rangeStart =
		data && data.total > 0 ? (data.page - 1) * PAGE_SIZE + 1 : 0;
	const rangeEnd = data ? Math.min(data.page * PAGE_SIZE, data.total) : 0;

	return (
		<section
			id="available-units"
			ref={sectionRef}
			aria-labelledby="available-units-title"
			className="space-y-7"
		>
			{/* Heading */}
			<div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
				<div className="max-w-2xl">
					<p className="text-sm font-semibold text-[#0284c7]">
						Available inventory
					</p>
					<h2
						id="available-units-title"
						className="mt-1 text-3xl font-extrabold tracking-tight text-[#023270] sm:text-4xl"
					>
						Vacant Commercial Spaces
					</h2>
					<p className="mt-2 text-sm leading-relaxed text-text-secondary">
						Browse move-in ready retail flagships, corporate suites, and atrium
						pavilions across all towers.
					</p>
				</div>

				<div className="flex flex-col items-start gap-1 md:items-end">
					<p
						role="status"
						aria-live="polite"
						className="text-sm font-semibold tabular-nums text-[#023270]"
					>
						{data
							? `${formatNumber(data.total)} ${data.total === 1 ? "space" : "spaces"} available`
							: "Loading inventory…"}
					</p>
					<span className="rounded-full border border-primary-100 bg-primary-50 px-2 py-0.5 text-[11px] font-medium text-text-secondary">
						Demonstration inventory
					</span>
				</div>
			</div>

			{/* Filters */}
			<div className="rounded-2xl border border-primary-100 bg-surface p-4 shadow-soft sm:p-5">
				<div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
					<div className="flex flex-wrap items-center gap-2.5">
						<span className="mr-1 hidden items-center gap-1.5 text-xs font-bold text-text-secondary sm:inline-flex">
							<SlidersHorizontal
								className="h-3.5 w-3.5 text-[#0da6f2]"
								aria-hidden="true"
							/>
							Filter
						</span>

						<FilterSelect
							label="Floor"
							value={floor}
							onChange={(e) => {
								setFloor(e.target.value);
								setPage(1);
							}}
						>
							{FLOORS.map((f) => (
								<option key={f.value} value={f.value}>
									{f.label}
								</option>
							))}
						</FilterSelect>

						<FilterSelect
							label="Wing"
							value={wing}
							onChange={(e) => {
								setWing(e.target.value);
								setPage(1);
							}}
						>
							{WINGS.map((w) => (
								<option key={w} value={w}>
									{w === "ALL" ? "All Wings" : `${w} Wing`}
								</option>
							))}
						</FilterSelect>

						<FilterSelect
							label="Unit type"
							value={unitType}
							onChange={(e) => {
								setUnitType(e.target.value);
								setPage(1);
							}}
						>
							{UNIT_TYPES.map((t) => (
								<option key={t} value={t}>
									{t === "ALL" ? "All Unit Types" : t}
								</option>
							))}
						</FilterSelect>
					</div>

					{/* Size presets (scrolls sideways inside itself on small screens) */}
					<div
						role="group"
						aria-label="Space size"
						className="scrollbar-hidden -mx-1 overflow-x-auto px-1"
					>
						<div className="inline-flex items-center gap-1 rounded-xl border border-primary-100 bg-primary-50 p-1">
							{SIZE_PRESETS.map((p) => (
								<button
									key={p.id}
									type="button"
									aria-pressed={sizePreset === p.id}
									onClick={() => {
										setSizePreset(p.id);
										setPage(1);
									}}
									className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
										sizePreset === p.id
											? "bg-white text-[#023270] shadow-soft"
											: "text-text-secondary hover:text-text-primary"
									}`}
								>
									{p.label}
								</button>
							))}
						</div>
					</div>
				</div>

				{activeFilters.length > 0 && (
					<div className="mt-4 flex flex-wrap items-center gap-2 border-t border-primary-100 pt-4">
						<span className="text-xs text-text-secondary">Active filters</span>
						{activeFilters.map((f) => (
							<button
								key={f.key}
								type="button"
								onClick={() => clearOne(f)}
								aria-label={`Remove filter: ${f.label}`}
								className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 py-1 pl-3 pr-2 text-xs font-semibold text-[#023270] transition-colors hover:bg-primary-100"
							>
								{f.label}
								<X className="h-3 w-3" aria-hidden="true" />
							</button>
						))}
						<button
							type="button"
							onClick={resetAll}
							className="ml-1 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#0284c7] hover:underline"
						>
							<RotateCcw className="h-3 w-3" aria-hidden="true" />
							Clear all
						</button>
					</div>
				)}
			</div>

			{/* Results */}
			{!data ? (
				<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{Array.from({ length: 6 }).map((_, i) => (
						<CardSkeleton key={i} />
					))}
				</div>
			) : data.items.length > 0 ? (
				<>
					<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
						{data.items.map((unit) => (
							<VacancyCard
								key={unit.id}
								unit={unit}
								currency={currency}
								onInspectUnit={onInspectUnit}
								onLeaseRequest={onLeaseRequest}
								onTelegramInquiry={onTelegramInquiry}
							/>
						))}
					</div>

					<nav
						aria-label="Vacancy results pages"
						className="flex flex-col items-center justify-between gap-3 border-t border-primary-100 pt-5 sm:flex-row"
					>
						<p className="text-xs tabular-nums text-text-secondary">
							Showing {formatNumber(rangeStart)}–{formatNumber(rangeEnd)} of{" "}
							{formatNumber(data.total)} · Page {data.page} of{" "}
							{formatNumber(data.totalPages)}
						</p>
						<div className="flex items-center gap-2">
							<button
								type="button"
								disabled={data.page <= 1}
								onClick={() => setPage((p) => Math.max(1, p - 1))}
								className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-primary-100 px-3.5 py-2 text-xs font-semibold text-[#023270] transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
							>
								<ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
								<span>Previous</span>
							</button>
							<button
								type="button"
								disabled={data.page >= data.totalPages}
								onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
								className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-primary-100 px-3.5 py-2 text-xs font-semibold text-[#023270] transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
							>
								<span>Next</span>
								<ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
							</button>
						</div>
					</nav>
				</>
			) : (
				<div className="rounded-2xl border border-dashed border-primary-200 bg-surface px-6 py-14 text-center">
					<Building2
						className="mx-auto h-8 w-8 text-primary-300"
						aria-hidden="true"
					/>
					<h3 className="mt-3 font-display text-lg font-bold text-[#023270]">
						No spaces match these filters
					</h3>
					<p className="mx-auto mt-1 max-w-sm text-sm text-text-secondary">
						Try a different floor, wing, or size, or clear the filters to see
						every vacant space.
					</p>
					<button
						type="button"
						onClick={resetAll}
						className="btn-accent mt-5 inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold"
					>
						<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
						Clear all filters
					</button>
				</div>
			)}
		</section>
	);
}
