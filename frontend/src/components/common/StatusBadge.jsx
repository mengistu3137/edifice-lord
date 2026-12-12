import React from "react";

const STATUS_CONFIG = {
	"Available / Move-In Ready": {
		bg: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/40",
		dot: "bg-emerald-500",
	},
	"Occupied - Paid": {
		bg: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/40",
		dot: "bg-[#0da6f2]",
	},
	"Occupied - Overdue / Arrears": {
		bg: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/40",
		dot: "bg-rose-500",
	},
	"Fit-Out Phase / Tenant Finishing": {
		bg: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/40",
		dot: "bg-amber-500",
	},
	"Under Maintenance / Inspection": {
		bg: "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
		dot: "bg-slate-400",
	},
};

export function StatusBadge({ status, compact = false }) {
	const config = STATUS_CONFIG[status] || {
		bg: "bg-slate-50 text-slate-600 border-slate-200",
		dot: "bg-slate-400",
	};

	return (
		<span
			className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${config.bg}`}
		>
			<span className={`w-1.5 h-1.5 rounded-full shrink-0 ${config.dot}`} />
			<span>{compact ? status.split(" / ")[0] : status}</span>
		</span>
	);
}