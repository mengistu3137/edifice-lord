import React, { useEffect, useState } from "react";
import { Calculator, Plus, Receipt } from "lucide-react";
import { formatCompactEtb, formatEtb } from "../../../lib/formatters.js";
import { mallEngine } from "../../../services/mallDataEngine.js";

const SCOPE_OPTIONS = [
	"HVAC & MEP",
	"Glazing & Facade",
	"Flooring & Stone",
	"Lighting & Electrical",
	"Partitioning & Millwork",
];

export function FitOutLedger({ onDataMutated }) {
	const [ledgers, setLedgers] = useState([]);
	const [selectedUnitId, setSelectedUnitId] = useState("");
	const [receiptRef, setReceiptRef] = useState("");
	const [vendor, setVendor] = useState("");
	const [scopeCategory, setScopeCategory] = useState("HVAC & MEP");
	const [amountEtb, setAmountEtb] = useState("");
	const [description, setDescription] = useState("");
	const [feedback, setFeedback] = useState(null);

	useEffect(() => {
		const list = mallEngine.getFitOuts();
		setLedgers(list);
		if (list.length > 0 && !selectedUnitId) {
			setSelectedUnitId(list[0].unitId);
		}
	}, [selectedUnitId]);

	const activeLedger =
		ledgers.find((l) => l.unitId === selectedUnitId) || ledgers[0] || null;

	const handleRunAbatement = () => {
		if (!activeLedger || activeLedger.remainingCreditEtb <= 0) return;
		const updated = mallEngine.runMonthlyRentAbatement(activeLedger.unitId);
		if (updated) {
			setLedgers((prev) =>
				prev.map((item) =>
					item.unitId === updated.unitId ? { ...updated } : item,
				),
			);
			setFeedback(
				`Applied 1 month rent abatement (${formatEtb(activeLedger.monthlyRentEtb)}) against renovation credit.`,
			);
			if (onDataMutated) onDataMutated();
		}
	};

	const handleLogCapEx = (e) => {
		e.preventDefault();
		if (!activeLedger) return;
		const numericAmount = Number(amountEtb);
		if (
			!receiptRef.trim() ||
			!vendor.trim() ||
			!numericAmount ||
			numericAmount <= 0
		)
			return;

		const updated = mallEngine.addFitOutCapEx(activeLedger.unitId, {
			receiptRef: receiptRef.trim(),
			vendor: vendor.trim(),
			scopeCategory,
			amountEtb: numericAmount,
			description:
				description.trim() || `${scopeCategory} tenant-financed fit-out works`,
			verifiedBy: "Eng. Dawit Tesfaye",
		});

		if (updated) {
			setLedgers((prev) =>
				prev.map((item) =>
					item.unitId === updated.unitId ? { ...updated } : item,
				),
			);
			setReceiptRef("");
			setVendor("");
			setAmountEtb("");
			setDescription("");
			setFeedback(
				`Logged ${formatEtb(numericAmount)} CapEx receipt (${receiptRef.trim()}).`,
			);
			if (onDataMutated) onDataMutated();
		}
	};

	if (!activeLedger) return null;

	return (
		<section id="fitout" className="space-y-5">
			<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
				<div>
					<div className="text-xs font-bold text-amber-600 tracking-wider uppercase">
						CapEx & Renovation Pool
					</div>
					<h2 className="text-2xl font-extrabold text-[#023270] tracking-tight">
						Tenant Fit-Out & Rent Credit Ledger
					</h2>
					<p className="text-xs text-text-secondary mt-1">
						Log contractor expenditures and amortize approved rent credits
						against monthly billings.
					</p>
				</div>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
				<div className="lg:col-span-4 rounded-xl border border-primary-100/70 bg-surface shadow-soft overflow-hidden">
					<div className="px-4 py-3 border-b border-primary-100/70 flex items-center justify-between bg-primary-50/40">
						<span className="text-xs font-bold text-[#023270]">
							Active Fit-Outs ({ledgers.length})
						</span>
						<span className="text-[11px] font-semibold text-text-secondary">
							Shell & Core
						</span>
					</div>

					<div className="divide-y divide-primary-100/70 max-h-[460px] overflow-y-auto">
						{ledgers.map((item) => {
							const selected = item.unitId === activeLedger.unitId;
							return (
								<button
									key={item.unitId}
									type="button"
									onClick={() => {
										setSelectedUnitId(item.unitId);
										setFeedback(null);
									}}
									className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
										selected ? "bg-[#0da6f2]/10" : "hover:bg-primary-50/40"
									}`}
								>
									<div className="flex items-center justify-between">
										<span className="font-mono text-xs font-bold text-[#023270]">
											{item.unitNumber}
										</span>
										<span className="text-xs font-bold text-amber-600 font-mono">
											{item.rolloverMonthsRemaining} mo left
										</span>
									</div>
									<div className="text-xs text-text-primary font-semibold mt-0.5 truncate">
										{item.tenantName}
									</div>
									<div className="mt-1 flex items-center justify-between text-[11px] text-text-secondary font-mono">
										<span>
											Credit: {formatCompactEtb(item.remainingCreditEtb)}
										</span>
										<span>{item.progressPct}% Progress</span>
									</div>
								</button>
							);
						})}
					</div>
				</div>

				<div className="lg:col-span-8 space-y-4">
					<div className="rounded-xl border border-primary-100/70 bg-surface p-5 shadow-soft space-y-4">
						<div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-primary-100/70">
							<div>
								<div className="text-xs font-mono text-[#0da6f2] font-semibold">
									{activeLedger.unitNumber} · {activeLedger.leaseId} ·{" "}
									{activeLedger.floor}
								</div>
								<h3 className="font-display text-lg font-bold text-[#023270] mt-0.5">
									{activeLedger.tenantName}
								</h3>
								<div className="text-xs text-text-secondary">
									Target Handover: {activeLedger.targetHandoverDate}
								</div>
							</div>

							<button
								type="button"
								disabled={activeLedger.remainingCreditEtb <= 0}
								onClick={handleRunAbatement}
								className="btn-accent inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold"
							>
								<Calculator className="w-3.5 h-3.5" />
								<span>
									{activeLedger.remainingCreditEtb <= 0
										? "Credit Exhausted"
										: "Apply Monthly Abatement"}
								</span>
							</button>
						</div>

						<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
							<div className="rounded-lg bg-primary-50/30 p-2.5 border border-primary-100/60">
								<span className="text-[11px] text-text-secondary">
									Approved Budget
								</span>
								<div className="font-mono font-bold text-sm text-[#023270] mt-0.5">
									{formatEtb(activeLedger.approvedBudgetEtb)}
								</div>
							</div>
							<div className="rounded-lg bg-primary-50/30 p-2.5 border border-primary-100/60">
								<span className="text-[11px] text-text-secondary">
									Verified CapEx
								</span>
								<div className="font-mono font-bold text-sm text-emerald-600 mt-0.5">
									{formatEtb(activeLedger.spentCapExEtb)}
								</div>
							</div>
							<div className="rounded-lg bg-primary-50/30 p-2.5 border border-primary-100/60">
								<span className="text-[11px] text-text-secondary">
									Remaining Credit
								</span>
								<div className="font-mono font-bold text-sm text-amber-600 mt-0.5">
									{formatEtb(activeLedger.remainingCreditEtb)}
								</div>
							</div>
							<div className="rounded-lg bg-primary-50/30 p-2.5 border border-primary-100/60">
								<span className="text-[11px] text-text-secondary">
									Amortization
								</span>
								<div className="font-mono font-bold text-sm text-[#023270] mt-0.5">
									{activeLedger.rolloverMonthsRemaining} Months
								</div>
							</div>
						</div>

						{feedback && (
							<div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800 font-medium">
								{feedback}
							</div>
						)}
					</div>

					<form
						onSubmit={handleLogCapEx}
						className="rounded-xl border border-primary-100/70 bg-surface p-4 shadow-soft space-y-3"
					>
						<h4 className="font-bold text-xs text-[#023270]">
							Log Tenant Capital Expenditure Receipt
						</h4>
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
							<input
								type="text"
								required
								value={receiptRef}
								onChange={(e) => setReceiptRef(e.target.value)}
								placeholder="Receipt Ref (e.g. RCP-104)"
								className="rounded-lg border border-primary-100/70 bg-primary-50/30 px-3 py-1.5 text-xs font-mono focus:outline-none focus:border-[#0da6f2]"
							/>
							<input
								type="text"
								required
								value={vendor}
								onChange={(e) => setVendor(e.target.value)}
								placeholder="Contractor / Vendor"
								className="rounded-lg border border-primary-100/70 bg-primary-50/30 px-3 py-1.5 text-xs focus:outline-none focus:border-[#0da6f2]"
							/>
							<select
								value={scopeCategory}
								onChange={(e) => setScopeCategory(e.target.value)}
								className="rounded-lg border border-primary-100/70 bg-primary-50/30 px-3 py-1.5 text-xs focus:outline-none focus:border-[#0da6f2]"
							>
								{SCOPE_OPTIONS.map((opt) => (
									<option key={opt} value={opt}>
										{opt}
									</option>
								))}
							</select>
							<input
								type="number"
								required
								min={1000}
								value={amountEtb}
								onChange={(e) => setAmountEtb(e.target.value)}
								placeholder="Amount in ETB"
								className="rounded-lg border border-primary-100/70 bg-primary-50/30 px-3 py-1.5 text-xs font-mono focus:outline-none focus:border-[#0da6f2]"
							/>
						</div>

						<div className="flex gap-2.5">
							<input
								type="text"
								value={description}
								onChange={(e) => setDescription(e.target.value)}
								placeholder="Scope description summary..."
								className="flex-1 rounded-lg border border-primary-100/70 bg-primary-50/30 px-3 py-1.5 text-xs focus:outline-none focus:border-[#0da6f2]"
							/>
							<button
								type="submit"
								className="btn-brand inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0"
							>
								<Plus className="w-3.5 h-3.5" />
								<span>Log Receipt</span>
							</button>
						</div>
					</form>

					<div className="rounded-xl border border-primary-100/70 bg-surface shadow-soft overflow-hidden">
						<div className="px-4 py-2.5 bg-primary-50/40 border-b border-primary-100/70 flex items-center justify-between text-xs font-bold text-[#023270]">
							<span>Verified CapEx Receipts</span>
							<Receipt className="w-4 h-4 text-slate-400" />
						</div>
						<div className="divide-y divide-primary-100/70 max-h-48 overflow-y-auto">
							{activeLedger.capExItems.map((item) => (
								<div
									key={item.id}
									className="p-3 text-xs flex justify-between items-center"
								>
									<div>
										<span className="font-mono font-bold text-[#023270]">
											{item.receiptRef}
										</span>
										<span className="text-text-secondary text-[11px] ml-2">
											({item.scopeCategory})
										</span>
										<div className="text-text-secondary mt-0.5">
											{item.description}
										</div>
									</div>
									<div className="font-mono font-bold text-emerald-600">
										{formatEtb(item.amountEtb)}
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}