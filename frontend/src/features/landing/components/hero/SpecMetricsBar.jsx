// frontend/src/features/landing/components/hero/SpecMetricsBar.jsx
import React from "react";
import { Maximize2, ShieldCheck, Zap, Activity } from "lucide-react";

export function SpecMetricsBar({ activeUnit }) {
	if (!activeUnit) return null;

	return (
		<div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
			<div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-4 flex items-center justify-between">
				<div>
					<span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider block">
						Net Usable Area
					</span>
					<span className="font-mono text-lg font-black text-white mt-0.5 block">
						{activeUnit.specs.areaSqm} m²
					</span>
				</div>
				<Maximize2 className="w-5 h-5 text-[#0da6f2]/80" />
			</div>

			<div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-4 flex items-center justify-between">
				<div>
					<span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider block">
						Clearance & Glazing
					</span>
					<span className="font-mono text-lg font-black text-white mt-0.5 block">
						{activeUnit.specs.ceilingHeightMeters}m ·{" "}
						{activeUnit.specs.frontageMeters}m
					</span>
				</div>
				<ShieldCheck className="w-5 h-5 text-emerald-400/80" />
			</div>

			<div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-4 flex items-center justify-between">
				<div>
					<span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider block">
						MEP / Power Capacity
					</span>
					<span className="font-mono text-lg font-black text-white mt-0.5 block">
						{activeUnit.specs.powerCapacityKw} kW · {activeUnit.specs.hvacTons}{" "}
						RT
					</span>
				</div>
				<Zap className="w-5 h-5 text-[#0da6f2]/80" />
			</div>

			<div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-4 flex items-center justify-between">
				<div>
					<span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider block">
						Riser & Egress
					</span>
					<span className="font-mono text-lg font-black text-white mt-0.5 block">
						{activeUnit.specs.riserCode} · {activeUnit.specs.exitDistanceMeters}
						m
					</span>
				</div>
				<Activity className="w-5 h-5 text-amber-400/80" />
			</div>
		</div>
	);
}