import React, { useState } from "react";
import {
	ArrowDown,
	ArrowLeftRight,
	ArrowUp,
	CalendarCheck,
	Compass,
	FileSignature,
	Layers,
	Maximize2,
	MoveHorizontal,
} from "lucide-react";
import { formatEtb } from "../../../lib/formatters.js";
import { SPATIAL_IMAGES, UNIT_TYPE_IMAGES } from "../../../utils/media.js";
import { ResilientImage } from "../../../components/common/ResilientImage.jsx";

const PERSPECTIVES = [
	{ id: "facade", label: "Facade", axisHint: "Front Elevation" },
	{ id: "interior", label: "Interior 360", axisHint: "Pan & Depth" },
	{ id: "ceiling", label: "Ceiling & Utilities", axisHint: "Upward MEP" },
	{ id: "floorplan", label: "Floor Plan", axisHint: "Risers & Exits" },
];

export function SpatialHeroShowcase({
	featuredUnits = [],
	activeUnit,
	onSelectUnit,
	onApplyLease,
	onScheduleInspection,
}) {
	const [perspective, setPerspective] = useState("facade");
	const [panOffset, setPanOffset] = useState(0);
	const [isDragging, setIsDragging] = useState(false);
	const [dragStartX, setDragStartX] = useState(0);
	const [activeRiser, setActiveRiser] = useState("hvac");

	if (!activeUnit) return null;

	const handlePointerDown = (e) => {
		if (perspective !== "interior") return;
		setIsDragging(true);
		setDragStartX(e.clientX);
	};

	const handlePointerMove = (e) => {
		if (!isDragging || perspective !== "interior") return;
		const delta = (e.clientX - dragStartX) * 0.08;
		setDragStartX(e.clientX);
		setPanOffset((prev) => Math.max(-14, Math.min(14, prev + delta)));
	};

	const handlePointerUp = () => setIsDragging(false);

	const getFacadeImage = () => {
		if (
			activeUnit.unitType === "Retail Shop" ||
			activeUnit.id === "A-N-GF-001"
		) {
			return SPATIAL_IMAGES.facade;
		}
		return UNIT_TYPE_IMAGES[activeUnit.unitType] || SPATIAL_IMAGES.facade;
	};

	const perspectiveDetails = {
		facade: {
			title: `${activeUnit.unitNumber} · ${activeUnit.headline}`,
			summary: `${activeUnit.specs.glazingSpec} fronting a 9.5m honed promenade with unobstructed pedestrian sightlines.`,
			specLine: `Frontage ${activeUnit.specs.frontageMeters}m · ${activeUnit.floor} Level · ${activeUnit.buildingName}`,
		},
		interior: {
			title: `Interior Spatial Volume · ${activeUnit.specs.areaSqm} m²`,
			summary: `Drag horizontally across the frame to inspect natural daylight distribution and architectural column rhythm.`,
			specLine: `Clear Span ${activeUnit.specs.areaSqm} m² · ${activeUnit.specs.ceilingHeightMeters}m Slab-to-Soffit`,
		},
		ceiling: {
			title: `Overhead MEP & Structural Clearance`,
			summary: `Architectural soffit fitted with chilled-water spiral HVAC mains, 3-phase busbars, and sprinkler grid.`,
			specLine: `Clearance ${activeUnit.specs.ceilingHeightMeters}m · ${activeUnit.specs.powerCapacityKw} kW · ${activeUnit.specs.hvacTons} RT Cooling`,
		},
		floorplan: {
			title: `CAD Layout · Utility Risers & Egress`,
			summary: `Direct connection to ${activeUnit.specs.riserCode} shaft and dual emergency fire exit corridor within ${activeUnit.specs.exitDistanceMeters}m.`,
			specLine: `Riser ${activeUnit.specs.riserCode} · Emergency Exit ${activeUnit.specs.exitDistanceMeters}m · ${activeUnit.wing} Wing`,
		},
	};

	const currentInfo = perspectiveDetails[perspective];

	return (
		<section
			id="showcase"
			aria-label="Interactive Spatial Multi-Axis Unit Showcase"
			className="relative w-full bg-[#02132b] text-white overflow-hidden rounded-2xl border border-primary-900 shadow-soft-xl"
		>
			<div className="relative z-20 px-5 pt-4 pb-3 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
				<div className="flex items-center gap-2.5 text-xs text-slate-300">
					<span className="font-semibold text-[#0da6f2]">
						Spatial Inspection
					</span>
					<span aria-hidden="true">·</span>
					<span className="font-mono text-white">{activeUnit.unitNumber}</span>
					<span aria-hidden="true">·</span>
					<span>{activeUnit.unitType}</span>
				</div>

				<div className="flex items-center gap-1.5 overflow-x-auto pb-1">
					{featuredUnits.slice(0, 5).map((unit) => {
						const selected = unit.id === activeUnit.id;
						return (
							<button
								key={unit.id}
								type="button"
								onClick={() => {
									onSelectUnit(unit);
									setPanOffset(0);
								}}
								className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
									selected
										? "bg-[#0da6f2] text-white shadow-soft font-semibold"
										: "text-slate-300 hover:text-white hover:bg-white/10"
								}`}
							>
								<span className="font-mono">{unit.unitNumber}</span>
								<span className="mx-1.5 opacity-60">·</span>
								<span>{unit.specs.areaSqm} m²</span>
							</button>
						);
					})}
				</div>
			</div>

			<div className="relative p-4 sm:p-6">
				<div
					onPointerDown={handlePointerDown}
					onPointerMove={handlePointerMove}
					onPointerUp={handlePointerUp}
					onPointerLeave={handlePointerUp}
					className={`relative h-[480px] sm:h-[540px] lg:h-[580px] w-full overflow-hidden rounded-xl border border-white/10 bg-slate-950 ${
						perspective === "interior"
							? "cursor-grab active:cursor-grabbing select-none"
							: ""
					}`}
				>
					{perspective === "facade" && (
						<div className="absolute inset-0">
							<ResilientImage
								src={getFacadeImage()}
								alt={`${activeUnit.unitNumber} facade`}
								fallbackTitle={`${activeUnit.unitNumber} Facade`}
								className="h-full w-full object-cover"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-[#02132b]/95 via-[#02132b]/30 to-[#02132b]/40" />
						</div>
					)}

					{perspective === "interior" && (
						<div className="absolute inset-0 overflow-hidden">
							<div
								style={{
									transform: `scale(1.15) translate3d(${panOffset}%, 0, 0)`,
								}}
								className="h-full w-full transition-transform duration-150 ease-out"
							>
								<ResilientImage
									src={SPATIAL_IMAGES.interior}
									alt={`${activeUnit.unitNumber} interior`}
									fallbackTitle={`${activeUnit.unitNumber} Interior 360`}
									className="h-full w-full object-cover"
								/>
							</div>
							<div className="absolute inset-0 bg-gradient-to-t from-[#02132b]/95 via-[#02132b]/25 to-[#02132b]/40 pointer-events-none" />

							<div className="absolute top-4 right-4 z-20 rounded-xl bg-slate-900/80 backdrop-blur-md px-3.5 py-2 flex items-center gap-3 border border-white/10">
								<MoveHorizontal className="w-4 h-4 text-[#0da6f2] shrink-0" />
								<div className="flex flex-col gap-1">
									<div className="flex items-center justify-between gap-4 text-[11px] text-slate-300">
										<span>Interior Pan</span>
										<span className="font-mono tabular-nums">
											{Math.round(panOffset * 6)}°
										</span>
									</div>
									<input
										type="range"
										min={-14}
										max={14}
										step={0.5}
										value={panOffset}
										onChange={(e) => setPanOffset(Number(e.target.value))}
										className="w-28 accent-[#0da6f2] cursor-pointer"
									/>
								</div>
							</div>
						</div>
					)}

					{perspective === "ceiling" && (
						<div className="absolute inset-0">
							<ResilientImage
								src={SPATIAL_IMAGES.ceiling}
								alt={`${activeUnit.unitNumber} ceiling`}
								fallbackTitle={`${activeUnit.unitNumber} Ceiling & MEP`}
								className="h-full w-full object-cover"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-[#02132b]/95 via-[#02132b]/30 to-[#02132b]/40" />
						</div>
					)}

					{perspective === "floorplan" && (
						<div className="absolute inset-0 bg-[#02132b] flex flex-col justify-between p-6">
							<div className="flex flex-wrap items-center justify-between gap-4 z-10">
								<div className="text-xs text-slate-300 flex items-center gap-2">
									<Compass className="w-4 h-4 text-[#0da6f2]" />
									<span>
										CAD Architectural Plan · {activeUnit.specs.areaSqm} m² Net
										Area
									</span>
								</div>
								<div className="flex items-center gap-1.5 bg-white/10 border border-white/15 p-1 rounded-lg">
									{[
										{ id: "hvac", label: "HVAC Risers" },
										{ id: "power", label: "3-Phase Bus" },
										{ id: "exit", label: "Egress Vector" },
									].map((layer) => (
										<button
											key={layer.id}
											type="button"
											onClick={() => setActiveRiser(layer.id)}
											className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
												activeRiser === layer.id
													? "bg-[#0da6f2] text-white"
													: "text-slate-300 hover:text-white"
											}`}
										>
											{layer.label}
										</button>
									))}
								</div>
							</div>

							<div className="relative flex-1 flex items-center justify-center my-2 overflow-hidden">
								<svg
									viewBox="0 0 820 340"
									className="w-full h-full max-h-[300px]"
									role="img"
								>
									<rect
										x="40"
										y="20"
										width="740"
										height="270"
										fill="#041a38"
										stroke="#0a3978"
										strokeWidth="1"
										rx="4"
									/>
									<rect
										x="110"
										y="45"
										width="600"
										height="225"
										fill="#032552"
										stroke="#38bdf8"
										strokeWidth="2"
									/>
									<line
										x1="150"
										y1="270"
										x2="670"
										y2="270"
										stroke="#0da6f2"
										strokeWidth="5"
									/>

									<rect
										x="610"
										y="52"
										width="92"
										height="68"
										fill="#02132b"
										stroke="#64748b"
										strokeWidth="1.5"
									/>
									<text
										x="656"
										y="83"
										textAnchor="middle"
										fill="#cbd5e1"
										fontSize="10"
										fontFamily="monospace"
									>
										{activeUnit.specs.riserCode}
									</text>

									{activeRiser === "hvac" && (
										<g>
											<path
												d="M 610 86 L 210 86 M 410 86 L 410 215 M 260 86 L 260 190"
												stroke="#0da6f2"
												strokeWidth="4"
												strokeLinecap="round"
												fill="none"
											/>
											<circle cx="260" cy="190" r="6" fill="#0da6f2" />
											<circle cx="410" cy="215" r="6" fill="#0da6f2" />
											<text
												x="230"
												y="75"
												fill="#bae6fd"
												fontSize="10"
												fontFamily="monospace"
											>
												CHILLED WATER MAIN · {activeUnit.specs.hvacTons} RT
											</text>
										</g>
									)}

									{activeRiser === "power" && (
										<g>
											<path
												d="M 610 104 L 165 104 L 165 245"
												stroke="#f59e0b"
												strokeWidth="3.5"
												strokeDasharray="6 4"
												fill="none"
											/>
											<rect
												x="148"
												y="220"
												width="34"
												height="24"
												fill="#f59e0b"
												rx="3"
											/>
											<text
												x="165"
												y="236"
												textAnchor="middle"
												fill="#02132b"
												fontSize="9"
												fontWeight="bold"
											>
												MDB
											</text>
											<text
												x="245"
												y="122"
												fill="#fcd34d"
												fontSize="10"
												fontFamily="monospace"
											>
												3-PHASE BUSBAR · {activeUnit.specs.powerCapacityKw} KW
											</text>
										</g>
									)}

									{activeRiser === "exit" && (
										<g>
											<path
												d="M 410 150 L 110 150 L 75 150"
												stroke="#10b981"
												strokeWidth="3"
												strokeDasharray="5 4"
												fill="none"
											/>
											<polygon points="62,150 76,143 76,157" fill="#10b981" />
											<text
												x="75"
												y="125"
												textAnchor="middle"
												fill="#6ee7b7"
												fontSize="9"
											>
												EXIT {activeUnit.specs.exitDistanceMeters}M
											</text>
										</g>
									)}
								</svg>
							</div>
						</div>
					)}

					<div className="hidden lg:flex absolute top-4 left-4 z-20 flex-col gap-1 bg-slate-900/80 backdrop-blur-md rounded-xl p-1.5 border border-white/10">
						{[
							{ id: "ceiling", label: "Ceiling & MEP", icon: ArrowUp },
							{ id: "facade", label: "Front Elevation", icon: Layers },
							{ id: "interior", label: "Interior 360", icon: ArrowDown },
							{ id: "floorplan", label: "Floor Plan", icon: ArrowLeftRight },
						].map((p) => {
							const Icon = p.icon;
							return (
								<button
									key={p.id}
									type="button"
									onClick={() => setPerspective(p.id)}
									className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
										perspective === p.id
											? "bg-[#0da6f2] text-white"
											: "text-slate-300 hover:bg-white/10"
									}`}
								>
									<Icon className="w-3.5 h-3.5" />
									<span>{p.label}</span>
								</button>
							);
						})}
					</div>

					<div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4 pointer-events-none">
						<div className="max-w-xl pointer-events-auto">
							<div className="text-xs text-slate-300 mb-1 flex items-center gap-2">
								<span className="font-mono text-white font-medium">
									{activeUnit.unitNumber}
								</span>
								<span aria-hidden="true">·</span>
								<span>{currentInfo.specLine}</span>
							</div>
							<h2 className="font-display text-xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
								{currentInfo.title}
							</h2>
							<p className="mt-1.5 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-lg">
								{currentInfo.summary}
							</p>
						</div>

						<div className="flex flex-col items-stretch sm:items-end gap-2.5 pointer-events-auto">
							<div className="rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 p-2 flex flex-wrap items-center gap-2">
								<div className="px-3 py-1 border-r border-white/15">
									<div className="text-[10px] text-slate-400">Lease Rate</div>
									<div className="text-xs font-mono font-semibold text-white">
										{activeUnit.isPoa
											? "Price on Application"
											: `${formatEtb(activeUnit.monthlyRentEtb)} / mo`}
									</div>
								</div>

								<button
									type="button"
									onClick={() => onApplyLease && onApplyLease(activeUnit)}
									className="btn-accent inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
								>
									<FileSignature className="w-3.5 h-3.5" />
									<span>Apply for Lease</span>
								</button>

								<button
									type="button"
									onClick={() =>
										onScheduleInspection && onScheduleInspection(activeUnit)
									}
									className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
								>
									<CalendarCheck className="w-3.5 h-3.5" />
									<span>Schedule Inspection</span>
								</button>
							</div>
						</div>
					</div>
				</div>

				<div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
					<div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 flex items-center justify-between">
						<div>
							<div className="text-slate-400 text-[11px]">
								Net Leasable Area
							</div>
							<div className="font-mono text-base font-bold text-white mt-0.5">
								{activeUnit.specs.areaSqm} m²
							</div>
						</div>
						<Maximize2 className="w-4 h-4 text-slate-400" />
					</div>

					<div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
						<div className="text-slate-400 text-[11px]">Ceiling & Frontage</div>
						<div className="font-mono text-base font-bold text-white mt-0.5">
							{activeUnit.specs.ceilingHeightMeters}m ·{" "}
							{activeUnit.specs.frontageMeters}m
						</div>
					</div>

					<div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
						<div className="text-slate-400 text-[11px]">MEP Capacity</div>
						<div className="font-mono text-base font-bold text-white mt-0.5">
							{activeUnit.specs.powerCapacityKw} kW ·{" "}
							{activeUnit.specs.hvacTons} RT
						</div>
					</div>

					<div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
						<div className="text-slate-400 text-[11px]">
							Utility Shaft / Riser
						</div>
						<div className="font-mono text-base font-bold text-white mt-0.5">
							{activeUnit.specs.riserCode} ·{" "}
							{activeUnit.specs.exitDistanceMeters}m
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}