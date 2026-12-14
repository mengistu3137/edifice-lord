// frontend/src/features/landing/components/LandingPortfolioStats.jsx
import React, { useMemo } from "react";
import { Building2, CheckCircle2, Layers, TrendingUp } from "lucide-react";
import { formatNumber } from "../../../lib/formatters.js";
import { mallEngine } from "../../../services/mallDataEngine.js";

export function LandingPortfolioStats() {
	const summary = useMemo(() => {
		try {
			return mallEngine.getPortfolioSummary();
		} catch {
			return null;
		}
	}, []);

	if (!summary?.totalUnits) return null;

	const metrics = [
		{
			label: "Commercial Units",
			value: formatNumber(summary.totalUnits),
			note: "Across four interconnected buildings",
			icon: Building2,
			accent: "text-[#023270]",
		},
		{
			label: "Available Spaces",
			value: formatNumber(summary.availableCount),
			note: "Move-in ready retail & offices",
			icon: CheckCircle2,
			accent: "text-[#0284c7]",
		},
		{
			label: "Active Occupancy",
			value: `${summary.occupancyRatePct}%`,
			note: "Institutional tenant retention",
			icon: TrendingUp,
			accent: "text-emerald-600",
		},
		{
			label: "Vertical Footprint",
			value: "4 Towers",
			note: "10 leasable levels · B1 to L08",
			icon: Layers,
			accent: "text-[#023270]",
		},
	];

	return (
		<section
			aria-label="Portfolio overview and statistics"
			className="border-b border-primary-100/80 bg-surface"
		>
			<div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
				<div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:items-center">
					<div>
						<span className="text-xs font-bold uppercase tracking-wider text-[#0284c7]">
							Portfolio At A Glance
						</span>
						<h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#023270] sm:text-3xl">
							Engineered for Enterprise Scale.
						</h2>
						<p className="mt-2 text-sm leading-relaxed text-text-secondary">
							Institutional property management uniting flagship retail,
							culinary pavilions, and Grade-A corporate suites on the Bole
							Commercial Corridor.
						</p>
					</div>

					<dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
						{metrics.map((item) => {
							const Icon = item.icon;
							return (
								<div
									key={item.label}
									className="rounded-2xl border border-primary-100/90 bg-background/60 p-4 transition-shadow duration-200 hover:shadow-soft"
								>
									<div className="flex items-center justify-between gap-2">
										<dt className="text-xs font-semibold text-text-secondary">
											{item.label}
										</dt>
										<Icon
											className="h-4 w-4 shrink-0 text-[#0da6f2]"
											aria-hidden="true"
										/>
									</div>
									<dd
										className={`mt-2 font-display text-2xl font-extrabold tabular-nums sm:text-3xl ${item.accent}`}
									>
										{item.value}
									</dd>
									<p className="mt-1 text-[11px] leading-snug text-text-secondary">
										{item.note}
									</p>
								</div>
							);
						})}
					</dl>
				</div>
			</div>
		</section>
	);
}
