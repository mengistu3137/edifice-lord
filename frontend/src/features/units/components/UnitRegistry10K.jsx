import React, { useEffect, useState } from "react";
import {
	ChevronLeft,
	ChevronRight,
	Eye,
	LayoutGrid,
	List,
	Search,
	X,
} from "lucide-react";
import {
	formatCompactEtb,
	formatEtb,
	formatNumber,
} from "../../../lib/formatters.js";
import { StatusBadge } from "../../../components/common/StatusBadge.jsx";
import { mallEngine } from "../../../services/mallDataEngine.js";

const BUILDINGS = [
	{ code: "ALL", label: "All Towers (10,000 Units)" },
	{ code: "A", label: "Tower A — Grand Atrium" },
	{ code: "B", label: "Tower B — East Promenade" },
	{ code: "C", label: "Pavilion C — Culinary & Leisure" },
	{ code: "D", label: "Annex D — Corporate & Suites" },
];

const WINGS = ["ALL", "North", "South", "East", "West", "Central"];
const FLOORS = [
	"ALL",
	"B1",
	"GF",
	"L01",
	"L02",
	"L03",
	"L04",
	"L05",
	"L06",
	"L07",
	"L08",
];

const STATUS_OPTIONS = [
	"ALL",
	"Available / Move-In Ready",
	"Occupied - Paid",
	"Occupied - Overdue / Arrears",
	"Fit-Out Phase / Tenant Finishing",
	"Under Maintenance / Inspection",
];

export function UnitRegistry10K({ summary, onInspectUnit, onDataMutated }) {
	const [building, setBuilding] = useState("ALL");
	const [wing, setWing] = useState("ALL");
	const [floor, setFloor] = useState("ALL");
	const [status, setStatus] = useState("ALL");
	const [searchInput, setSearchInput] = useState("");
	const [viewMode, setViewMode] = useState("table");
	const [page, setPage] = useState(1);
	const [data, setData] = useState(null);
	const [selectedUnit, setSelectedUnit] = useState(null);

	useEffect(() => {
		const res = mallEngine.queryUnits({
			building,
			wing,
			floor,
			status,
			search: searchInput,
			page,
			limit: viewMode === "grid" ? 36 : 20,
		});
		setData(res);
	}, [building, wing, floor, status, searchInput, page, viewMode]);

	const handleStatusChange = (unitId, newStatus) => {
		const updated = mallEngine.updateUnitStatus(unitId, newStatus);
		if (updated) {
			setSelectedUnit({ ...updated });
			setData((prev) => ({
				...prev,
				items: prev.items.map((u) => (u.id === updated.id ? updated : u)),
			}));
			if (onDataMutated) onDataMutated();
		}
	};

	return (
		<section id="registry" className="space-y-5">
			<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
				<div>
					<div className="text-xs font-bold text-[#0da6f2] tracking-wider uppercase">
						Asset Operations
					</div>
					<h2 className="text-2xl font-extrabold text-[#023270] tracking-tight">
						10,000-Unit Master Registry
					</h2>
					<p className="text-xs text-text-secondary mt-1">
						Real-time multi-tower hierarchy across Building, Wing, Floor, and
						MEP capacity specs.
					</p>
				</div>

				<div className="flex items-center gap-1 rounded-xl bg-primary-50 p-1 border border-primary-100/70">
					<button
						type="button"
						onClick={() => setViewMode("table")}
						className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
							viewMode === "table"
								? "bg-white text-[#023270] shadow-soft"
								: "text-text-secondary"
						}`}
					>
						<List className="w-3.5 h-3.5" />
						<span>Table View</span>
					</button>
					<button
						type="button"
						onClick={() => setViewMode("grid")}
						className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
							viewMode === "grid"
								? "bg-white text-[#023270] shadow-soft"
								: "text-text-secondary"
						}`}
					>
						<LayoutGrid className="w-3.5 h-3.5" />
						<span>Grid View</span>
					</button>
				</div>
			</div>

			{summary && (
				<div className="grid grid-cols-2 md:grid-cols-5 gap-3">
					<div className="rounded-xl border border-primary-100/70 bg-surface p-4 shadow-soft">
						<div className="text-xs text-text-secondary font-medium">
							Total Inventory
						</div>
						<div className="mt-1 font-mono text-xl font-bold text-[#023270] tabular-nums">
							{formatNumber(summary.totalUnits)}
						</div>
						<div className="text-[11px] text-text-secondary mt-0.5">
							{summary.occupancyRatePct}% Occupancy
						</div>
					</div>
					<div className="rounded-xl border border-primary-100/70 bg-surface p-4 shadow-soft">
						<div className="text-xs text-text-secondary font-medium">
							Occupied — Paid
						</div>
						<div className="mt-1 font-mono text-xl font-bold text-emerald-600 tabular-nums">
							{formatNumber(summary.occupiedPaidCount)}
						</div>
						<div className="text-[11px] text-text-secondary mt-0.5">
							{formatCompactEtb(summary.totalMonthlyBillingEtb)} / mo
						</div>
					</div>
					<div className="rounded-xl border border-primary-100/70 bg-surface p-4 shadow-soft">
						<div className="text-xs text-text-secondary font-medium">
							Available Units
						</div>
						<div className="mt-1 font-mono text-xl font-bold text-[#0da6f2] tabular-nums">
							{formatNumber(summary.availableCount)}
						</div>
						<div className="text-[11px] text-text-secondary mt-0.5">
							Move-In Ready
						</div>
					</div>
					<div className="rounded-xl border border-primary-100/70 bg-surface p-4 shadow-soft">
						<div className="text-xs text-text-secondary font-medium">
							Fit-Out Active
						</div>
						<div className="mt-1 font-mono text-xl font-bold text-amber-600 tabular-nums">
							{formatNumber(summary.fitOutCount)}
						</div>
						<div className="text-[11px] text-text-secondary mt-0.5">
							{formatCompactEtb(summary.activeFitOutCreditEtb)} Credit
						</div>
					</div>
					<div className="rounded-xl border border-primary-100/70 bg-surface p-4 shadow-soft col-span-2 md:col-span-1">
						<div className="text-xs text-text-secondary font-medium">
							Overdue / Arrears
						</div>
						<div className="mt-1 font-mono text-xl font-bold text-rose-600 tabular-nums">
							{formatNumber(summary.overdueArrearsCount)}
						</div>
						<div className="text-[11px] text-rose-500 font-semibold mt-0.5">
							{formatCompactEtb(summary.totalArrearsEtb)} Due
						</div>
					</div>
				</div>
			)}

			<div className="rounded-xl border border-primary-100/70 bg-surface p-4 shadow-soft space-y-3">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
					<div className="lg:col-span-2 relative">
						<Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
						<input
							type="search"
							value={searchInput}
							onChange={(e) => setSearchInput(e.target.value)}
							placeholder="Search unit (e.g. A-N-GF-001) or tenant..."
							className="w-full rounded-lg border border-primary-100/70 bg-primary-50/40 pl-9 pr-3 py-2 text-xs text-text-primary focus:outline-none focus:border-[#0da6f2]"
						/>
					</div>

					<select
						value={building}
						onChange={(e) => {
							setBuilding(e.target.value);
							setPage(1);
						}}
						className="rounded-lg border border-primary-100/70 bg-primary-50/40 px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#0da6f2]"
					>
						{BUILDINGS.map((b) => (
							<option key={b.code} value={b.code}>
								{b.label}
							</option>
						))}
					</select>

					<div className="grid grid-cols-2 gap-2">
						<select
							value={wing}
							onChange={(e) => {
								setWing(e.target.value);
								setPage(1);
							}}
							className="rounded-lg border border-primary-100/70 bg-primary-50/40 px-2.5 py-2 text-xs font-medium focus:outline-none focus:border-[#0da6f2]"
						>
							{WINGS.map((w) => (
								<option key={w} value={w}>
									{w === "ALL" ? "All Wings" : `${w} Wing`}
								</option>
							))}
						</select>
						<select
							value={floor}
							onChange={(e) => {
								setFloor(e.target.value);
								setPage(1);
							}}
							className="rounded-lg border border-primary-100/70 bg-primary-50/40 px-2.5 py-2 text-xs font-medium focus:outline-none focus:border-[#0da6f2]"
						>
							{FLOORS.map((f) => (
								<option key={f} value={f}>
									{f === "ALL" ? "All Floors" : f}
								</option>
							))}
						</select>
					</div>

					<select
						value={status}
						onChange={(e) => {
							setStatus(e.target.value);
							setPage(1);
						}}
						className="rounded-lg border border-primary-100/70 bg-primary-50/40 px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#0da6f2]"
					>
						{STATUS_OPTIONS.map((s) => (
							<option key={s} value={s}>
								{s === "ALL" ? "All Statuses" : s}
							</option>
						))}
					</select>
				</div>
			</div>

			{data && data.items.length > 0 ? (
				<>
					{viewMode === "table" ? (
						<div className="w-full overflow-x-auto rounded-xl border border-primary-100/70 bg-surface shadow-soft">
							<table className="w-full text-left text-xs text-text-primary">
								<thead className="bg-primary-50/50 border-b border-primary-100/70 text-[11px] font-bold text-text-secondary uppercase">
									<tr>
										<th className="py-3 px-4">Unit ID</th>
										<th className="py-3 px-4">Location</th>
										<th className="py-3 px-4">Type</th>
										<th className="py-3 px-4 text-right">Area</th>
										<th className="py-3 px-4">Tenant</th>
										<th className="py-3 px-4">Status</th>
										<th className="py-3 px-4 text-right">Monthly Rent</th>
										<th className="py-3 px-4 text-right">Action</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-primary-100/70">
									{data.items.map((unit) => (
										<tr
											key={unit.id}
											onClick={() => setSelectedUnit(unit)}
											className="hover:bg-primary-50/40 transition-colors cursor-pointer"
										>
											<td className="py-2.5 px-4 font-mono font-bold text-[#023270]">
												{unit.unitNumber}
											</td>
											<td className="py-2.5 px-4 text-text-secondary">
												Tower {unit.buildingCode} · {unit.wing} · {unit.floor}
											</td>
											<td className="py-2.5 px-4 font-medium">
												{unit.unitType}
											</td>
											<td className="py-2.5 px-4 text-right font-mono">
												{unit.specs.areaSqm} m²
											</td>
											<td className="py-2.5 px-4 font-semibold text-text-primary truncate max-w-[180px]">
												{unit.tenantName || (
													<span className="text-slate-400 font-normal">
														Unassigned
													</span>
												)}
											</td>
											<td className="py-2.5 px-4">
												<StatusBadge status={unit.status} compact />
											</td>
											<td className="py-2.5 px-4 text-right font-mono font-semibold">
												{unit.isPoa ? "POA" : formatEtb(unit.monthlyRentEtb)}
											</td>
											<td className="py-2.5 px-4 text-right">
												<button
													type="button"
													onClick={(e) => {
														e.stopPropagation();
														if (onInspectUnit) onInspectUnit(unit);
													}}
													className="inline-flex items-center gap-1 rounded-lg border border-primary-100/80 px-2 py-1 text-[11px] font-semibold text-[#023270] hover:bg-primary-50"
												>
													<Eye className="w-3 h-3 text-[#0da6f2]" />
													<span>3D</span>
												</button>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					) : (
						<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
							{data.items.map((unit) => (
								<div
									key={unit.id}
									onClick={() => setSelectedUnit(unit)}
									className="rounded-xl border border-primary-100/70 bg-surface p-3.5 hover:border-[#0da6f2] shadow-soft transition-colors cursor-pointer flex flex-col justify-between gap-2"
								>
									<div className="flex items-start justify-between">
										<div>
											<div className="font-mono text-xs font-bold text-[#023270]">
												{unit.unitNumber}
											</div>
											<div className="text-[11px] text-text-secondary">
												{unit.unitType} · {unit.specs.areaSqm} m²
											</div>
										</div>
										<span className="font-mono text-[11px] text-slate-400">
											{unit.floor}
										</span>
									</div>
									<div className="text-xs font-semibold text-text-primary truncate">
										{unit.tenantName || "Vacant"}
									</div>
									<StatusBadge status={unit.status} compact />
								</div>
							))}
						</div>
					)}

					<div className="flex items-center justify-between pt-2">
						<span className="text-xs text-text-secondary font-mono">
							Page {data.page} of {formatNumber(data.totalPages)} (
							{formatNumber(data.total)} units)
						</span>
						<div className="flex items-center gap-2">
							<button
								type="button"
								disabled={data.page <= 1}
								onClick={() => setPage((p) => Math.max(1, p - 1))}
								className="inline-flex items-center gap-1 rounded-lg border border-primary-100/70 px-3 py-1.5 text-xs font-semibold text-text-secondary disabled:opacity-40 hover:bg-primary-50"
							>
								<ChevronLeft className="w-3.5 h-3.5" />
								<span>Previous</span>
							</button>
							<button
								type="button"
								disabled={data.page >= data.totalPages}
								onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
								className="inline-flex items-center gap-1 rounded-lg border border-primary-100/70 px-3 py-1.5 text-xs font-semibold text-text-secondary disabled:opacity-40 hover:bg-primary-50"
							>
								<span>Next</span>
								<ChevronRight className="w-3.5 h-3.5" />
							</button>
						</div>
					</div>
				</>
			) : (
				<div className="rounded-xl border border-primary-100/70 bg-surface p-12 text-center text-sm text-text-secondary">
					No units match the selected filters.
				</div>
			)}

			{selectedUnit && (
				<div
					className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs"
					role="dialog"
				>
					<div className="w-full max-w-md h-full bg-surface border-l border-primary-100/70 p-6 overflow-y-auto flex flex-col justify-between shadow-soft-xl animate-menu-in">
						<div className="space-y-5">
							<div className="flex items-start justify-between pb-4 border-b border-primary-100/70">
								<div>
									<div className="font-mono text-xs font-bold text-[#0da6f2]">
										{selectedUnit.unitNumber}
									</div>
									<h3 className="font-display text-lg font-bold text-[#023270] mt-0.5">
										{selectedUnit.headline}
									</h3>
									<div className="text-xs text-text-secondary">
										{selectedUnit.buildingName} · {selectedUnit.wing} Wing ·{" "}
										{selectedUnit.floor}
									</div>
								</div>
								<button
									type="button"
									onClick={() => setSelectedUnit(null)}
									className="p-1 rounded-lg hover:bg-primary-50 text-text-secondary"
								>
									<X className="w-4 h-4" />
								</button>
							</div>

							<div>
								<div className="text-xs font-bold text-text-secondary mb-2">
									Current Status
								</div>
								<StatusBadge status={selectedUnit.status} />
							</div>

							<div className="grid grid-cols-2 gap-3 text-xs">
								<div className="rounded-lg border border-primary-100/70 p-3 bg-primary-50/20">
									<div className="text-text-secondary">Net Area</div>
									<div className="font-mono font-bold text-sm mt-0.5">
										{selectedUnit.specs.areaSqm} m²
									</div>
								</div>
								<div className="rounded-lg border border-primary-100/70 p-3 bg-primary-50/20">
									<div className="text-text-secondary">Monthly Rate</div>
									<div className="font-mono font-bold text-sm mt-0.5">
										{selectedUnit.isPoa
											? "POA"
											: formatEtb(selectedUnit.monthlyRentEtb)}
									</div>
								</div>
							</div>

							<div>
								<label className="block text-xs font-bold text-text-secondary mb-2">
									Update Operational Status
								</label>
								<div className="space-y-1.5">
									{STATUS_OPTIONS.filter((s) => s !== "ALL").map((opt) => (
										<button
											key={opt}
											type="button"
											onClick={() => handleStatusChange(selectedUnit.id, opt)}
											className={`w-full text-left rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
												selectedUnit.status === opt
													? "border-[#0da6f2] bg-[#0da6f2]/10 text-[#023270]"
													: "border-primary-100/70 hover:bg-primary-50 text-text-secondary"
											}`}
										>
											{opt}
										</button>
									))}
								</div>
							</div>
						</div>

						<div className="pt-4 border-t border-primary-100/70">
							<button
								type="button"
								onClick={() => {
									if (onInspectUnit) onInspectUnit(selectedUnit);
									setSelectedUnit(null);
								}}
								className="btn-brand w-full py-2.5 rounded-xl text-xs font-semibold"
							>
								Inspect in 3D Spatial Showcase
							</button>
						</div>
					</div>
				</div>
			)}
		</section>
	);
}