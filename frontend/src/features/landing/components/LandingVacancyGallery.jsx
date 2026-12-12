import React, { memo, useEffect, useState } from "react";
import {
	ArrowUpRight,
	ChevronLeft,
	ChevronRight,
	Lock,
	Send,
	SlidersHorizontal,
} from "lucide-react";
import { formatEtb, formatNumber } from "../../../lib/formatters.js";
import { getUnitCardImage } from "../../../utils/media.js";
import { ResilientImage } from "../../../components/common/ResilientImage.jsx";
import { mallEngine } from "../../../services/mallDataEngine.js";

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

const VacancyCard = memo(function VacancyCard({
	unit,
	onInspectUnit,
	onLeaseRequest,
	onTelegramInquiry,
}) {
	return (
		<article className="group flex flex-col overflow-hidden rounded-2xl border border-primary-100/70 bg-surface shadow-soft hover:shadow-soft-xl hover:border-[#0da6f2]/50 transition-all">
			<div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
				<ResilientImage
					src={getUnitCardImage(unit.unitType, unit.id)}
					alt={`${unit.unitNumber} ${unit.unitType}`}
					fallbackTitle={`${unit.unitNumber} · ${unit.unitType}`}
					className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
				/>
				<div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

				<button
					type="button"
					onClick={() => onInspectUnit(unit)}
					className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/20 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-slate-900 transition-colors cursor-pointer"
				>
					<span>3D Spatial View</span>
					<ArrowUpRight className="w-3.5 h-3.5 text-[#0da6f2]" />
				</button>
			</div>

			<div className="flex flex-1 flex-col justify-between p-5 space-y-3">
				<div>
					<div className="flex items-center gap-1.5 text-xs text-text-secondary font-mono">
						<span className="font-bold text-[#023270]">{unit.unitNumber}</span>
						<span>·</span>
						<span>{unit.floor}</span>
						<span>·</span>
						<span>{unit.wing} Wing</span>
						<span>·</span>
						<span className="tabular-nums font-semibold">
							{unit.specs.areaSqm} m²
						</span>
					</div>

					<h3 className="font-display font-bold text-base text-[#023270] mt-1 leading-snug">
						{unit.headline}
					</h3>

					<p className="text-xs text-text-secondary mt-1">
						{unit.buildingName} · {unit.specs.ceilingHeightMeters}m Clearance ·{" "}
						{unit.specs.powerCapacityKw} kW Feed
					</p>
				</div>

				<div className="pt-3 border-t border-primary-100/60 space-y-3">
					<div className="flex items-center justify-between">
						{unit.isPoa ? (
							<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-700">
								<Lock className="w-3.5 h-3.5" />
								<span>Price on Application</span>
							</span>
						) : (
							<div>
								<span className="font-mono text-base font-bold text-[#023270]">
									{formatEtb(unit.monthlyRentEtb)}
								</span>
								<span className="text-xs text-text-secondary"> / month</span>
							</div>
						)}
					</div>

					<div className="grid grid-cols-2 gap-2">
						<button
							type="button"
							onClick={() => onTelegramInquiry(unit)}
							className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-primary-100/80 bg-primary-50/50 px-3 py-2 text-xs font-bold text-[#023270] hover:bg-primary-50 transition-colors cursor-pointer"
						>
							<Send className="w-3.5 h-3.5 text-[#0da6f2]" />
							<span>Telegram</span>
						</button>
						<button
							type="button"
							onClick={() => onLeaseRequest(unit)}
							className="btn-accent inline-flex items-center justify-center rounded-xl px-3 py-2 text-xs font-bold"
						>
							Apply for Lease
						</button>
					</div>
				</div>
			</div>
		</article>
	);
});

export function LandingVacancyGallery({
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
			limit: 9,
		});
		setData(res);
	}, [floor, wing, unitType, sizePreset, page]);

	return (
		<section id="available-units" className="space-y-6">
			<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
				<div>
					<div className="text-xs font-bold text-[#0da6f2] tracking-wider uppercase">
						Available Inventory
					</div>
					<h2 className="text-2xl sm:text-3xl font-extrabold text-[#023270] tracking-tight">
						Vacant Commercial Spaces
					</h2>
					<p className="text-xs sm:text-sm text-text-secondary mt-1">
						Browse move-in ready retail flagships, corporate suites, and atrium
						pavilions across all towers.
					</p>
				</div>

				<div className="text-xs text-text-secondary font-mono">
					{data
						? `${formatNumber(data.total)} spaces available`
						: "Querying inventory..."}
				</div>
			</div>

			{/* Filter Dock */}
			<div className="rounded-2xl border border-primary-100/70 bg-surface p-4 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-4">
				<div className="flex flex-wrap items-center gap-2.5">
					<div className="inline-flex items-center gap-1.5 text-xs font-bold text-text-secondary mr-1">
						<SlidersHorizontal className="w-3.5 h-3.5 text-[#0da6f2]" />
						<span>Filter</span>
					</div>

					<select
						value={floor}
						onChange={(e) => {
							setFloor(e.target.value);
							setPage(1);
						}}
						className="rounded-xl border border-primary-100/70 bg-primary-50/40 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#0da6f2]"
					>
						{FLOORS.map((f) => (
							<option key={f.value} value={f.value}>
								{f.label}
							</option>
						))}
					</select>

					<select
						value={wing}
						onChange={(e) => {
							setWing(e.target.value);
							setPage(1);
						}}
						className="rounded-xl border border-primary-100/70 bg-primary-50/40 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#0da6f2]"
					>
						{WINGS.map((w) => (
							<option key={w} value={w}>
								{w === "ALL" ? "All Wings" : `${w} Wing`}
							</option>
						))}
					</select>

					<select
						value={unitType}
						onChange={(e) => {
							setUnitType(e.target.value);
							setPage(1);
						}}
						className="rounded-xl border border-primary-100/70 bg-primary-50/40 px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#0da6f2]"
					>
						{UNIT_TYPES.map((t) => (
							<option key={t} value={t}>
								{t === "ALL" ? "All Unit Types" : t}
							</option>
						))}
					</select>
				</div>

				{/* Size Presets */}
				<div className="flex flex-wrap items-center gap-1.5">
					<div className="flex items-center gap-1 rounded-xl bg-primary-50 p-1 border border-primary-100/60">
						{SIZE_PRESETS.map((preset) => (
							<button
								key={preset.id}
								type="button"
								onClick={() => {
									setSizePreset(preset.id);
									setPage(1);
								}}
								className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
									sizePreset === preset.id
										? "bg-white text-[#023270] shadow-soft"
										: "text-text-secondary hover:text-text-primary"
								}`}
							>
								{preset.label}
							</button>
						))}
					</div>
				</div>
			</div>

			{/* Grid Cards */}
			{data && data.items.length > 0 ? (
				<>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{data.items.map((unit) => (
							<VacancyCard
								key={unit.id}
								unit={unit}
								onInspectUnit={onInspectUnit}
								onLeaseRequest={onLeaseRequest}
								onTelegramInquiry={onTelegramInquiry}
							/>
						))}
					</div>

					<div className="flex items-center justify-between border-t border-primary-100/70 pt-4">
						<span className="text-xs text-text-secondary font-mono">
							Page {data.page} of {formatNumber(data.totalPages)}
						</span>
						<div className="flex items-center gap-2">
							<button
								type="button"
								disabled={data.page <= 1}
								onClick={() => setPage((p) => Math.max(1, p - 1))}
								className="inline-flex items-center gap-1 rounded-xl border border-primary-100/70 px-3 py-1.5 text-xs font-semibold text-text-secondary disabled:opacity-40 hover:bg-primary-50 cursor-pointer"
							>
								<ChevronLeft className="w-3.5 h-3.5" />
								<span>Previous</span>
							</button>
							<button
								type="button"
								disabled={data.page >= data.totalPages}
								onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
								className="inline-flex items-center gap-1 rounded-xl border border-primary-100/70 px-3 py-1.5 text-xs font-semibold text-text-secondary disabled:opacity-40 hover:bg-primary-50 cursor-pointer"
							>
								<span>Next</span>
								<ChevronRight className="w-3.5 h-3.5" />
							</button>
						</div>
					</div>
				</>
			) : (
				<div className="rounded-2xl border border-primary-100/70 bg-surface p-12 text-center text-sm text-text-secondary">
					No vacant spaces match the selected combination.
				</div>
			)}
		</section>
	);
}