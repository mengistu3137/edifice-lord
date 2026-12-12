import React, { useEffect, useState } from "react";
import {
	AlertTriangle,
	Bell,
	CheckCircle2,
	Download,
	FileText,
	Printer,
	Search,
	ShieldCheck,
	X,
} from "lucide-react";
import { formatEtb } from "../../../lib/formatters.js";
import { mallEngine } from "../../../services/mallDataEngine.js";

export function LeaseArrearsTracker({ onDataMutated }) {
	const [leases, setLeases] = useState([]);
	const [statusFilter, setStatusFilter] = useState("ALL");
	const [search, setSearch] = useState("");
	const [invoiceLease, setInvoiceLease] = useState(null);

	useEffect(() => {
		const records = mallEngine.getLeases(statusFilter, search);
		setLeases(records);
	}, [statusFilter, search]);

	const handleSendReminder = (leaseId) => {
		const updated = mallEngine.sendLeaseReminder(leaseId);
		if (updated) {
			setLeases((prev) =>
				prev.map((l) => (l.leaseId === updated.leaseId ? { ...updated } : l)),
			);
		}
	};

	const handleSettlePayment = (leaseId) => {
		const updated = mallEngine.settleLeasePayment(leaseId);
		if (updated) {
			setLeases((prev) =>
				prev.map((l) => (l.leaseId === updated.leaseId ? { ...updated } : l)),
			);
			if (onDataMutated) onDataMutated();
		}
	};

	const handleDownloadStatement = (lease) => {
		const isPaid = lease.paymentStatus === "Paid";
		const docText = [
			"EDIFICELORD COMMERCIAL LEASING SYSTEM",
			isPaid
				? "OFFICIAL RENT PAYMENT RECEIPT"
				: "COMMERCIAL RENT INVOICE & ARREARS STATEMENT",
			"================================================================",
			`Document Ref:      DOC-${lease.leaseId}-${new Date().toISOString().slice(0, 10)}`,
			`Lease Agreement:   ${lease.leaseId}`,
			`Premises / Unit:   ${lease.unitNumber} (${lease.buildingName} · ${lease.floor})`,
			`Tenant Entity:     ${lease.tenantName}`,
			`Contract Term:     ${lease.startDate} to ${lease.endDate}`,
			"----------------------------------------------------------------",
			`Monthly Base Rent: ${formatEtb(lease.monthlyRentEtb)}`,
			`Security Deposit:  ${formatEtb(lease.securityDepositEtb)} (${lease.depositVaultRef})`,
			`Outstanding Due:   ${formatEtb(lease.arrearsEtb)}`,
			`Payment Status:    ${lease.paymentStatus}`,
			`Reminder Status:   ${lease.reminderStatus}`,
			"================================================================",
			"Generated electronically by EdificeLord Treasury.",
		].join("\n");

		const blob = new Blob([docText], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `${lease.leaseId}_${isPaid ? "receipt" : "statement"}.txt`;
		document.body.appendChild(link);
		link.click();
		link.remove();
		URL.revokeObjectURL(url);
	};

	return (
		<section id="leases" className="space-y-5">
			<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
				<div>
					<div className="text-xs font-bold text-[#0da6f2] tracking-wider uppercase">
						Treasury & Compliance
					</div>
					<h2 className="text-2xl font-extrabold text-[#023270] tracking-tight">
						Lease & Arrears Tracker
					</h2>
					<p className="text-xs text-text-secondary mt-1">
						Escrow deposits, overdue notices, payment reconciliations, and
						digital rent receipts.
					</p>
				</div>
			</div>

			<div className="rounded-xl border border-primary-100/70 bg-surface p-4 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
				<div className="flex items-center gap-1 rounded-xl bg-primary-50 p-1 border border-primary-100/70">
					{["ALL", "Overdue / Arrears", "Paid"].map((tab) => (
						<button
							key={tab}
							type="button"
							onClick={() => setStatusFilter(tab)}
							className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
								statusFilter === tab
									? "bg-white text-[#023270] shadow-soft"
									: "text-text-secondary"
							}`}
						>
							{tab === "ALL" ? "All Leases" : tab}
						</button>
					))}
				</div>

				<div className="relative w-full md:w-80">
					<Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
					<input
						type="search"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						placeholder="Search lease ID, tenant, or unit..."
						className="w-full rounded-lg border border-primary-100/70 bg-primary-50/40 pl-9 pr-3 py-2 text-xs text-text-primary focus:outline-none focus:border-[#0da6f2]"
					/>
				</div>
			</div>

			<div className="w-full overflow-x-auto rounded-xl border border-primary-100/70 bg-surface shadow-soft">
				<table className="w-full text-left text-xs text-text-primary">
					<thead className="bg-primary-50/50 border-b border-primary-100/70 text-[11px] font-bold text-text-secondary uppercase">
						<tr>
							<th className="py-3 px-4">Lease ID / Unit</th>
							<th className="py-3 px-4">Tenant & Term</th>
							<th className="py-3 px-4">Escrow Deposit</th>
							<th className="py-3 px-4 text-right">Monthly Rent</th>
							<th className="py-3 px-4 text-right">Arrears Due</th>
							<th className="py-3 px-4">Reminder Status</th>
							<th className="py-3 px-4 text-right">Actions</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-primary-100/70">
						{leases.map((lease) => {
							const isOverdue = lease.paymentStatus === "Overdue / Arrears";
							return (
								<tr
									key={lease.leaseId}
									className="hover:bg-primary-50/40 transition-colors"
								>
									<td className="py-3 px-4 whitespace-nowrap">
										<div className="font-mono font-bold text-[#023270]">
											{lease.leaseId}
										</div>
										<div className="text-[11px] text-text-secondary font-mono">
											{lease.unitNumber} · {lease.floor}
										</div>
									</td>

									<td className="py-3 px-4">
										<div className="font-bold text-text-primary">
											{lease.tenantName}
										</div>
										<div className="text-[11px] text-text-secondary font-mono">
											{lease.startDate} → {lease.endDate}
										</div>
									</td>

									<td className="py-3 px-4 whitespace-nowrap">
										<div className="inline-flex items-center gap-1.5 font-mono font-semibold text-emerald-700">
											<ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
											<span>{formatEtb(lease.securityDepositEtb)}</span>
										</div>
										<div className="text-[10px] text-text-secondary font-mono">
											{lease.depositVaultRef}
										</div>
									</td>

									<td className="py-3 px-4 text-right font-mono font-semibold">
										{formatEtb(lease.monthlyRentEtb)}
									</td>

									<td className="py-3 px-4 text-right whitespace-nowrap">
										{isOverdue ? (
											<div>
												<span className="inline-flex items-center gap-1 font-mono font-bold text-rose-600">
													<AlertTriangle className="w-3.5 h-3.5" />
													<span>{formatEtb(lease.arrearsEtb)}</span>
												</span>
												<div className="text-[10px] text-rose-500 font-mono">
													{lease.daysOverdue} days overdue
												</div>
											</div>
										) : (
											<span className="inline-flex items-center gap-1 font-mono font-semibold text-emerald-600">
												<CheckCircle2 className="w-3.5 h-3.5" />
												<span>Settled</span>
											</span>
										)}
									</td>

									<td className="py-3 px-4 whitespace-nowrap">
										<div className="font-semibold text-text-primary">
											{lease.reminderStatus}
										</div>
										{lease.lastReminderAt && (
											<div className="text-[10px] text-text-secondary font-mono">
												Sent {lease.lastReminderAt}
											</div>
										)}
									</td>

									<td className="py-3 px-4 text-right whitespace-nowrap">
										<div className="inline-flex items-center gap-1.5">
											{isOverdue && (
												<>
													<button
														type="button"
														onClick={() => handleSendReminder(lease.leaseId)}
														className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 hover:bg-amber-100 cursor-pointer"
													>
														<Bell className="w-3 h-3" />
														<span>Remind</span>
													</button>
													<button
														type="button"
														onClick={() => handleSettlePayment(lease.leaseId)}
														className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700 cursor-pointer"
													>
														<span>Mark Paid</span>
													</button>
												</>
											)}
											<button
												type="button"
												onClick={() => setInvoiceLease(lease)}
												className="inline-flex items-center gap-1 rounded-lg border border-primary-100/80 px-2.5 py-1 text-[11px] font-semibold text-[#023270] hover:bg-primary-50 cursor-pointer"
											>
												<FileText className="w-3 h-3 text-[#0da6f2]" />
												<span>{isOverdue ? "Invoice" : "Receipt"}</span>
											</button>
										</div>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>

			{invoiceLease && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
					<div className="w-full max-w-xl rounded-2xl bg-surface border border-primary-100/70 p-6 shadow-soft-xl space-y-4 animate-menu-in">
						<div className="flex items-center justify-between border-b border-primary-100/70 pb-3">
							<h3 className="font-display font-bold text-base text-[#023270]">
								{invoiceLease.paymentStatus === "Paid"
									? "Official Rent Receipt"
									: "Commercial Rent Invoice"}
							</h3>
							<button
								type="button"
								onClick={() => setInvoiceLease(null)}
								className="p-1 text-text-secondary hover:bg-primary-50 rounded-lg cursor-pointer"
							>
								<X className="w-4 h-4" />
							</button>
						</div>

						<div className="space-y-3 text-xs">
							<div className="flex justify-between border-b border-primary-100/70 pb-3">
								<div>
									<div className="font-bold text-sm text-[#023270]">
										EdificeLord Properties
									</div>
									<div className="text-text-secondary text-[11px]">
										Treasury & Asset Compliance
									</div>
								</div>
								<div className="text-right font-mono">
									<div className="font-bold text-[#023270]">
										DOC-{invoiceLease.leaseId}
									</div>
									<div className="text-text-secondary text-[11px]">
										Date: 2026-11-25
									</div>
								</div>
							</div>

							<div className="grid grid-cols-2 gap-3">
								<div>
									<span className="text-text-secondary">Billed Entity:</span>
									<div className="font-bold text-text-primary text-sm mt-0.5">
										{invoiceLease.tenantName}
									</div>
								</div>
								<div>
									<span className="text-text-secondary">Premises:</span>
									<div className="font-mono font-bold text-text-primary mt-0.5">
										{invoiceLease.unitNumber} ({invoiceLease.floor})
									</div>
								</div>
							</div>

							<div className="rounded-xl border border-primary-100/70 overflow-hidden mt-3">
								<div className="bg-primary-50/50 px-4 py-2 flex justify-between font-bold text-text-secondary">
									<span>Description</span>
									<span>Amount</span>
								</div>
								<div className="p-4 space-y-2">
									<div className="flex justify-between">
										<span>Base Rent ({invoiceLease.unitType})</span>
										<span className="font-mono font-bold">
											{formatEtb(invoiceLease.monthlyRentEtb)}
										</span>
									</div>
									<div className="flex justify-between text-text-secondary">
										<span>Escrow Vault ({invoiceLease.depositVaultRef})</span>
										<span className="font-mono">
											{formatEtb(invoiceLease.securityDepositEtb)}
										</span>
									</div>
									<div className="flex justify-between pt-2 border-t border-primary-100/70 font-bold text-sm text-[#023270]">
										<span>
											Total{" "}
											{invoiceLease.arrearsEtb > 0 ? "Outstanding" : "Paid"}
										</span>
										<span className="font-mono">
											{formatEtb(
												invoiceLease.arrearsEtb > 0
													? invoiceLease.arrearsEtb
													: invoiceLease.monthlyRentEtb,
											)}
										</span>
									</div>
								</div>
							</div>

							<div className="flex items-center justify-end gap-2.5 pt-3">
								<button
									type="button"
									onClick={() => handleDownloadStatement(invoiceLease)}
									className="inline-flex items-center gap-1.5 rounded-lg border border-primary-100/80 px-3 py-1.5 font-semibold text-text-secondary hover:bg-primary-50 cursor-pointer"
								>
									<Download className="w-3.5 h-3.5" />
									<span>Download</span>
								</button>
								<button
									type="button"
									onClick={() => window.print()}
									className="btn-brand inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs"
								>
									<Printer className="w-3.5 h-3.5" />
									<span>Print</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</section>
	);
}