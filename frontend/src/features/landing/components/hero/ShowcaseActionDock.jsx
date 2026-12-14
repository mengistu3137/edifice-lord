// frontend/src/features/landing/components/hero/ShowcaseActionDock.jsx
import React from "react";
import {
	FileSignature,
	CalendarCheck,
	CheckCircle2,
	MapPin,
} from "lucide-react";
import {
	formatCurrency,
	formatPricePerSqm,
} from "../../../../lib/formatters.js";

export function ShowcaseActionDock({
	activeUnit,
	currentInfo,
	currency = "ETB",
	onApplyLease,
	onScheduleInspection,
}) {
	return (
		<div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pointer-events-none">
			{/* Left Spec & Title Block */}
			<div className="max-w-xl pointer-events-auto">
				<div className="flex flex-wrap items-center gap-2 mb-2">
					<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-extrabold shadow-sm">
						<CheckCircle2 className="w-3.5 h-3.5" />
						<span>{currentInfo?.badge}</span>
					</span>
					<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/20 text-white text-xs font-bold">
						<MapPin className="w-3.5 h-3.5 text-[#0da6f2]" />
						<span>
							{activeUnit.buildingName} ({activeUnit.floor} Floor)
						</span>
					</span>
				</div>

				<h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-md">
					{currentInfo.title}
				</h2>

				<p className="mt-2 text-sm sm:text-base font-medium text-slate-100 drop-shadow-sm leading-relaxed max-w-lg">
					{currentInfo.summary}
				</p>
			</div>

			{/* Right Action Ribbon with Currency Support */}
			<div className="flex flex-col items-stretch sm:items-end gap-3 pointer-events-auto shrink-0">
				<div className="rounded-2xl bg-slate-950/85 backdrop-blur-xl border border-white/25 p-3.5 flex flex-wrap items-center gap-3 shadow-2xl">
					<div className="px-3.5 py-1 border-r border-white/25 text-left">
						<div className="flex items-center gap-2">
							<span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">
								Lease Rate ({currency})
							</span>
							<span className="text-[10px] text-[#0da6f2] font-mono">
								{formatPricePerSqm(
									activeUnit.monthlyRentEtb,
									activeUnit.specs.areaSqm,
									currency,
								)}
							</span>
						</div>
						<span className="font-mono text-sm sm:text-base font-extrabold text-white">
							{activeUnit.isPoa
								? "Price on Application"
								: `${formatCurrency(activeUnit.monthlyRentEtb, currency)} / mo`}
						</span>
					</div>

					<button
						type="button"
						onClick={() => onApplyLease && onApplyLease(activeUnit)}
						className="btn-accent inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-md cursor-pointer"
					>
						<FileSignature className="w-4 h-4" />
						<span>Apply for Lease</span>
					</button>

					<button
						type="button"
						onClick={() =>
							onScheduleInspection && onScheduleInspection(activeUnit)
						}
						className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/20 hover:bg-white/30 border border-white/30 text-white transition-colors cursor-pointer"
					>
						<CalendarCheck className="w-4 h-4 text-[#0da6f2]" />
						<span>Schedule Tour</span>
					</button>
				</div>
			</div>
		</div>
	);
}