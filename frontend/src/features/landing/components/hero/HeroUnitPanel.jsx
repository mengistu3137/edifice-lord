// frontend/src/features/landing/components/hero/HeroUnitPanel.jsx
import React from "react";
import {
	Building2,
	ChevronLeft,
	ChevronRight,
	Eye,
	FileSignature,
	Layers,
	Maximize2,
	MoveVertical,
	Zap,
} from "lucide-react";
import {
	formatCurrency,
	formatPricePerSqm,
} from "../../../../lib/formatters.js";
import { getUnitCardImage } from "../../../../utils/media.js";
import { ResilientImage } from "../../../../components/common/ResilientImage.jsx";

export function HeroUnitPanel({
	activeUnit,
	featuredUnits = [],
	currency = "ETB",
	isInspectingSpace = false,
	onSelectUnit,
	onViewUnit,
	onApplyLease,
}) {
	if (!activeUnit) return null;

	const units = featuredUnits.slice(0, 6);
	const currentIndex = Math.max(
		0,
		units.findIndex((u) => u.id === activeUnit.id),
	);

	const rawStatus =
		typeof activeUnit.status === "string" && activeUnit.status
			? activeUnit.status.split(" / ")[0]
			: "Available";
	const isAvailable = /^available/i.test(rawStatus);

	const stepUnit = (delta) => {
		if (!units.length || !onSelectUnit) return;
		const nextIndex = (currentIndex + delta + units.length) % units.length;
		onSelectUnit(units[nextIndex]);
	};

	return (
		<aside
			aria-label="Featured rental space"
			className="w-full rounded-2xl border border-white/20 bg-[#02132b]/62 p-4 text-white shadow-[0_24px_60px_-15px_rgba(1,14,34,0.6),inset_0_1px_0_0_rgba(255,255,255,0.16)] backdrop-blur-2xl sm:p-5"
		>
			{/* Panel Header: Featured Selector & Quick Stepper */}
			<div className="flex items-center justify-between gap-2">
				<div className="flex items-center gap-2">
					<span className="inline-flex h-2 w-2 rounded-full bg-[#0da6f2] shadow-[0_0_10px_#0da6f2]" />
					<span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-300">
						Featured Space
					</span>
				</div>

				{units.length > 1 && (
					<div className="flex items-center gap-1.5">
						<span className="mr-1 font-mono text-[11px] tabular-nums text-slate-400">
							{currentIndex + 1}/{units.length}
						</span>
						<button
							type="button"
							onClick={() => stepUnit(-1)}
							aria-label="Previous featured space"
							className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
						>
							<ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
						</button>
						<button
							type="button"
							onClick={() => stepUnit(1)}
							aria-label="Next featured space"
							className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
						>
							<ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
						</button>
					</div>
				)}
			</div>

			{/* Featured Units Thumbnail Strip */}
			{units.length > 0 && (
				<div
					role="group"
					aria-label="Choose a featured space"
					className="scrollbar-hidden -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 py-1"
				>
					{units.map((unit) => {
						const selected = unit.id === activeUnit.id;
						return (
							<button
								key={unit.id}
								type="button"
								onClick={() => onSelectUnit && onSelectUnit(unit)}
								aria-pressed={selected}
								aria-label={`${unit.unitNumber}, ${unit.unitType}, ${unit.specs.areaSqm} square metres`}
								className={`group relative h-14 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl transition-all duration-200 ${
									selected
										? "ring-2 ring-[#0da6f2] ring-offset-2 ring-offset-[#02132b]"
										: "opacity-65 hover:opacity-100"
								}`}
							>
								<ResilientImage
									src={getUnitCardImage(unit.unitType, unit.id)}
									alt=""
									fallbackTitle={unit.unitNumber}
									className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
								/>
								<span
									aria-hidden="true"
									className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#01142e]/90 to-transparent px-1 py-0.5 text-center font-mono text-[9px] font-bold text-white"
								>
									{unit.floor}
								</span>
							</button>
						);
					})}
				</div>
			)}

			{/* Unit Identity & Availability */}
			<div className="mt-4 flex items-start justify-between gap-3">
				<div className="min-w-0">
					<div className="flex flex-wrap items-center gap-2">
						<span className="font-mono text-xs font-bold text-[#7dd3fc]">
							{activeUnit.unitNumber}
						</span>
						<span className="text-white/25" aria-hidden="true">
							·
						</span>
						<span className="text-xs font-medium text-slate-300">
							{activeUnit.unitType}
						</span>
					</div>
					<h2 className="mt-1 line-clamp-2 font-display text-lg font-bold leading-snug text-white">
						{activeUnit.headline}
					</h2>
					<p className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
						<Building2
							className="h-3.5 w-3.5 shrink-0 text-[#0da6f2]"
							aria-hidden="true"
						/>
						<span className="truncate">
							{activeUnit.buildingName} · {activeUnit.wing} Wing
						</span>
					</p>
				</div>

				<span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white">
					<span
						aria-hidden="true"
						className={`h-1.5 w-1.5 rounded-full ${
							isAvailable ? "bg-emerald-400" : "bg-amber-400"
						}`}
					/>
					{rawStatus}
				</span>
			</div>

			{/* Fluent 2x2 Architectural Spec Matrix */}
			<dl className="mt-4 grid grid-cols-2 gap-2">
				<div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
					<dt className="flex items-center gap-1.5 text-[11px] text-slate-300">
						<Layers className="h-3 w-3 text-[#0da6f2]" aria-hidden="true" />
						Floor Level
					</dt>
					<dd className="mt-0.5 font-mono text-sm font-bold text-white">
						{activeUnit.floor}
					</dd>
				</div>
				<div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
					<dt className="flex items-center gap-1.5 text-[11px] text-slate-300">
						<Maximize2 className="h-3 w-3 text-[#0da6f2]" aria-hidden="true" />
						Net Area
					</dt>
					<dd className="mt-0.5 font-mono text-sm font-bold tabular-nums text-white">
						{activeUnit.specs.areaSqm} m²
					</dd>
				</div>
				<div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
					<dt className="flex items-center gap-1.5 text-[11px] text-slate-300">
						<MoveVertical
							className="h-3 w-3 text-[#0da6f2]"
							aria-hidden="true"
						/>
						Clearance
					</dt>
					<dd className="mt-0.5 font-mono text-sm font-bold tabular-nums text-white">
						{activeUnit.specs.ceilingHeightMeters} m
					</dd>
				</div>
				<div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
					<dt className="flex items-center gap-1.5 text-[11px] text-slate-300">
						<Zap className="h-3 w-3 text-[#0da6f2]" aria-hidden="true" />
						Power Supply
					</dt>
					<dd className="mt-0.5 font-mono text-sm font-bold tabular-nums text-white">
						{activeUnit.specs.powerCapacityKw} kW
					</dd>
				</div>
			</dl>

			{/* Lease Rate */}
			<div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 pt-3.5">
				{activeUnit.isPoa ? (
					<div>
						<span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
							Commercial Terms
						</span>
						<span className="font-display text-lg font-bold text-white">
							Price on Application
						</span>
					</div>
				) : (
					<div>
						<span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
							Monthly Lease ({currency})
						</span>
						<div className="flex items-baseline gap-1.5">
							<span className="font-display text-2xl font-bold tabular-nums text-white">
								{formatCurrency(activeUnit.monthlyRentEtb, currency)}
							</span>
							<span className="text-xs text-slate-300">/ mo</span>
						</div>
					</div>
				)}

				{!activeUnit.isPoa && (
					<span className="rounded-lg border border-[#0da6f2]/30 bg-[#0da6f2]/10 px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums text-[#7dd3fc]">
						{formatPricePerSqm(
							activeUnit.monthlyRentEtb,
							activeUnit.specs.areaSqm,
							currency,
						)}
					</span>
				)}
			</div>

			{/* Actions */}
			<div className="mt-4 grid grid-cols-2 gap-2.5">
				<button
					type="button"
					onClick={onViewUnit}
					aria-pressed={isInspectingSpace}
					className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
						isInspectingSpace
							? "border-[#0da6f2] bg-[#0da6f2]/20 text-white"
							: "border-white/25 bg-white/[0.04] text-white hover:bg-white/10"
					}`}
				>
					<Eye className="h-4 w-4 text-[#0da6f2]" aria-hidden="true" />
					<span>{isInspectingSpace ? "Viewing Space" : "View Space"}</span>
				</button>
				<button
					type="button"
					onClick={() => onApplyLease && onApplyLease(activeUnit)}
					className="btn-accent inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold sm:text-sm"
				>
					<FileSignature className="h-4 w-4" aria-hidden="true" />
					<span>Request Lease</span>
				</button>
			</div>
		</aside>
	);
}
