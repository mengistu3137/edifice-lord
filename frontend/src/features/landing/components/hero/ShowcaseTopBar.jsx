// frontend/src/features/landing/components/hero/ShowcaseTopBar.jsx
import React from "react";
import { Sparkles, Pause, Play, Compass } from "lucide-react";

export function ShowcaseTopBar({
	featuredUnits = [],
	activeUnit,
	onSelectUnit,
	isAutoPlaying,
	onToggleAutoPlay,
}) {
	return (
		<div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3 flex flex-wrap items-center justify-between gap-3">
			{/* Brand Inspection Badge & Tour Toggle */}
			<div className="flex items-center gap-2">
				<span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0da6f2] text-white text-[11px] font-extrabold shadow-sm tracking-wide">
					<Sparkles className="w-3.5 h-3.5" />
					<span>Architectural Spatial Tour</span>
				</span>

				<button
					type="button"
					onClick={onToggleAutoPlay}
					className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-all cursor-pointer backdrop-blur-md"
				>
					{isAutoPlaying ? (
						<Pause className="w-3 h-3 text-[#0da6f2]" />
					) : (
						<Play className="w-3 h-3 text-emerald-400" />
					)}
					<span>{isAutoPlaying ? "Auto Cycle" : "Paused"}</span>
				</button>
			</div>

			{/* Featured Unit Selector Chips */}
			<div className="flex items-center gap-2 overflow-x-auto scrollbar-hidden py-1">
				<div className="flex items-center gap-1.5 text-xs text-slate-400 mr-1 hidden sm:flex">
					<Compass className="w-3.5 h-3.5 text-[#0da6f2]" />
					<span>Select Unit:</span>
				</div>

				{featuredUnits.slice(0, 5).map((unit) => {
					const isSelected = unit.id === activeUnit?.id;
					return (
						<button
							key={unit.id}
							type="button"
							onClick={() => onSelectUnit(unit)}
							className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
								isSelected
									? "bg-[#0da6f2] text-white shadow-soft scale-105"
									: "bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200"
							}`}
						>
							<span className="font-mono">{unit.unitNumber}</span>
							<span className="mx-1 text-white/50">·</span>
							<span>{unit.specs.areaSqm} m²</span>
						</button>
					);
				})}
			</div>
		</div>
	);
}