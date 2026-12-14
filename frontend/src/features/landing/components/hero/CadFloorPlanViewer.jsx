// frontend/src/features/landing/components/hero/CadFloorPlanViewer.jsx
import React, { useState } from "react";
import { Compass } from "lucide-react";

export function CadFloorPlanViewer({ activeUnit }) {
	const [activeLayer, setActiveLayer] = useState("hvac");

	const layers = [
		{ id: "hvac", label: "HVAC Risers" },
		{ id: "power", label: "3-Phase Busbar" },
		{ id: "exit", label: "Egress Vector" },
	];

	return (
		<div className="absolute inset-0 bg-[#02132b] flex flex-col justify-between p-6 sm:p-8">
			{/* CAD Sub-Header */}
			<div className="flex flex-wrap items-center justify-between gap-4 z-10">
				<div className="text-xs text-slate-300 flex items-center gap-2">
					<Compass className="w-4 h-4 text-[#0da6f2]" />
					<span className="font-bold text-white">
						CAD Architectural Plan · {activeUnit.specs.areaSqm} m² Net Area
					</span>
				</div>

				{/* Layer Selector */}
				<div className="flex items-center gap-1.5 bg-white/10 border border-white/15 p-1 rounded-xl">
					{layers.map((layer) => (
						<button
							key={layer.id}
							type="button"
							onClick={() => setActiveLayer(layer.id)}
							className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
								activeLayer === layer.id
									? "bg-[#0da6f2] text-white shadow-soft"
									: "text-slate-300 hover:text-white"
							}`}
						>
							{layer.label}
						</button>
					))}
				</div>
			</div>

			{/* Vector Blueprint */}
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
						strokeWidth="1.5"
						rx="6"
					/>
					<rect
						x="110"
						y="45"
						width="600"
						height="225"
						fill="#032552"
						stroke="#38bdf8"
						strokeWidth="2.5"
						rx="4"
					/>
					<line
						x1="150"
						y1="270"
						x2="670"
						y2="270"
						stroke="#0da6f2"
						strokeWidth="6"
						strokeLinecap="round"
					/>

					<rect
						x="610"
						y="52"
						width="92"
						height="68"
						fill="#02132b"
						stroke="#64748b"
						strokeWidth="1.5"
						rx="4"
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

					{activeLayer === "hvac" && (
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
								fontWeight="bold"
							>
								CHILLED WATER MAIN · {activeUnit.specs.hvacTons} RT COOLING
							</text>
						</g>
					)}

					{activeLayer === "power" && (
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
								fontWeight="bold"
							>
								3-PHASE BUSBAR · {activeUnit.specs.powerCapacityKw} KW
							</text>
						</g>
					)}

					{activeLayer === "exit" && (
						<g>
							<path
								d="M 410 150 L 110 150 L 75 150"
								stroke="#10b981"
								strokeWidth="3.5"
								strokeDasharray="5 4"
								fill="none"
							/>
							<polygon points="62,150 76,143 76,157" fill="#10b981" />
							<text
								x="75"
								y="125"
								textAnchor="middle"
								fill="#6ee7b7"
								fontSize="10"
								fontWeight="bold"
							>
								EMERGENCY EXIT {activeUnit.specs.exitDistanceMeters}M
							</text>
						</g>
					)}
				</svg>
			</div>

			<div className="text-center text-xs text-slate-400 font-mono">
				Riser Code: {activeUnit.specs.riserCode} · Fire Exit Corridor:{" "}
				{activeUnit.specs.exitDistanceMeters}m · Net Leasable Area:{" "}
				{activeUnit.specs.areaSqm} m²
			</div>
		</div>
	);
}