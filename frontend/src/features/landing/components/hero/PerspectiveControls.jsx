// frontend/src/features/landing/components/hero/PerspectiveControls.jsx
import React from "react";

export function PerspectiveControls({
	perspectives = [],
	activePerspective,
	onSelectPerspective,
	progress = 0,
	isAutoPlaying = false,
}) {
	return (
		<div className="absolute top-5 left-1/2 -translate-x-1/2 z-30 w-auto max-w-[95%]">
			<div className="rounded-full bg-slate-950/85 backdrop-blur-xl border border-white/20 p-1 flex items-center gap-1 shadow-soft-xl overflow-x-auto scrollbar-hidden">
				{perspectives.map((p) => {
					const isActive = activePerspective === p.id;
					const Icon = p.icon;
					return (
						<button
							key={p.id}
							type="button"
							onClick={() => onSelectPerspective(p.id)}
							className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
								isActive
									? "bg-[#0da6f2] text-white shadow-soft scale-[1.02]"
									: "text-slate-300 hover:text-white hover:bg-white/10"
							}`}
						>
							<Icon className="w-3.5 h-3.5" />
							<span>{p.label}</span>
						</button>
					);
				})}
			</div>

			{/* Auto-Play Cycle Progress Indicator */}
			{isAutoPlaying && (
				<div className="w-full h-1 bg-white/15 rounded-full mt-1.5 overflow-hidden">
					<div
						className="h-full bg-[#0da6f2] transition-all duration-75"
						style={{ width: `${progress}%` }}
					/>
				</div>
			)}
		</div>
	);
}