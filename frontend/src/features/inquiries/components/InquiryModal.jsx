import React, { useEffect, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Modal } from "../../../components/ui/Modal.jsx";
import { Button } from "../../../components/ui/Button.jsx";
import { mallEngine } from "../../../services/mallDataEngine.js";

export function InquiryModal({ open, mode, unit, onClose, onSubmitted }) {
	const [companyName, setCompanyName] = useState("");
	const [contactName, setContactName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [preferredDate, setPreferredDate] = useState("2026-12-03");
	const [notes, setNotes] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState(null);
	const [submittedRecord, setSubmittedRecord] = useState(null);

	useEffect(() => {
		if (open) {
			setError(null);
			setSubmittedRecord(null);
			if (unit) {
				setNotes(
					mode === "Physical Inspection"
						? `Requesting on-site MEP and facade inspection for unit ${unit.unitNumber} (${unit.floor}, ${unit.specs.areaSqm} m²).`
						: `Commercial lease application for unit ${unit.unitNumber} (${unit.floor}, ${unit.specs.areaSqm} m²).`,
				);
			}
		}
	}, [open, mode, unit]);

	const targetUnitId = unit?.unitNumber || "A-N-GF-001";
	const targetFloor = unit?.floor || "GF";
	const targetArea = unit?.specs?.areaSqm || 640;

	const telegramMessage = encodeURIComponent(
		`Hello EdificeLord Leasing Desk,\n\nI would like to inquire about:\n• Unit ID: ${targetUnitId}\n• Floor: ${targetFloor}\n• Dimension: ${targetArea} m²\n• Type: ${unit?.unitType || "Commercial Space"}\n\nPlease share availability and dossier.`,
	);
	const telegramUrl = `https://t.me/EdificeLordLeasing?text=${telegramMessage}`;

	const handleSubmit = (e) => {
		e.preventDefault();
		setError(null);

		if (
			!companyName.trim() ||
			!contactName.trim() ||
			!email.includes("@") ||
			phone.trim().length < 6
		) {
			setError(
				"Please enter a valid company name, contact person, email, and phone number.",
			);
			return;
		}

		setSubmitting(true);
		try {
			const created = mallEngine.createInquiry({
				inquiryType: mode,
				unitId: targetUnitId,
				unitNumber: targetUnitId,
				floor: targetFloor,
				areaSqm: targetArea,
				companyName: companyName.trim(),
				contactName: contactName.trim(),
				email: email.trim(),
				phone: phone.trim(),
				preferredDate:
					mode === "Physical Inspection" ? preferredDate : undefined,
				notes: notes.trim(),
			});
			setSubmittedRecord(created);
			if (onSubmitted) onSubmitted(created);
		} catch {
			setError("Unable to log inquiry. Please try again.");
		} finally {
			setSubmitting(false);
		}
	};

	const getTitle = () => {
		if (mode === "Physical Inspection") return "Schedule Physical Inspection";
		if (mode === "Telegram Inquiry")
			return "Direct Telegram & Leasing Dispatch";
		return "Submit Commercial Lease Application";
	};

	return (
		<Modal
			isOpen={open}
			onClose={onClose}
			title={getTitle()}
			description={`Unit ${targetUnitId} · Floor ${targetFloor} · ${targetArea} m²`}
			size="md"
		>
			{submittedRecord ? (
				<div className="space-y-4 py-2">
					<div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
						<CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
						<div>
							<div className="text-sm font-semibold text-emerald-900">
								Application Logged ({submittedRecord.id})
							</div>
							<p className="text-xs text-emerald-800 mt-1">
								Your request for unit {submittedRecord.unitNumber} has been
								submitted to the EdificeLord Commercial Leasing Desk.
							</p>
						</div>
					</div>
					<div className="flex justify-end pt-2">
						<Button variant="primary" onClick={onClose}>
							Done
						</Button>
					</div>
				</div>
			) : (
				<form onSubmit={handleSubmit} className="space-y-4">
					{mode === "Telegram Inquiry" && (
						<div className="rounded-xl border border-blue-200 bg-blue-50/80 p-3.5 flex items-center justify-between gap-4">
							<div className="text-xs text-blue-900">
								<div className="font-semibold">Direct Telegram Channel</div>
								<div className="text-blue-700 text-[11px] mt-0.5">
									Unit {targetUnitId} details pre-filled.
								</div>
							</div>
							<a
								href={telegramUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="btn-accent inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
							>
								<Send className="w-3.5 h-3.5" />
								<span>Open Telegram</span>
							</a>
						</div>
					)}

					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
						<div>
							<label className="block text-xs font-semibold text-slate-700 mb-1">
								Company / Brand
							</label>
							<input
								type="text"
								required
								value={companyName}
								onChange={(e) => setCompanyName(e.target.value)}
								placeholder="e.g. Horizon Retail PLC"
								className="w-full rounded-lg border border-primary-100/70 bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#0da6f2]"
							/>
						</div>
						<div>
							<label className="block text-xs font-semibold text-slate-700 mb-1">
								Contact Person
							</label>
							<input
								type="text"
								required
								value={contactName}
								onChange={(e) => setContactName(e.target.value)}
								placeholder="Full name"
								className="w-full rounded-lg border border-primary-100/70 bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#0da6f2]"
							/>
						</div>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
						<div>
							<label className="block text-xs font-semibold text-slate-700 mb-1">
								Corporate Email
							</label>
							<input
								type="email"
								required
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder="name@company.com"
								className="w-full rounded-lg border border-primary-100/70 bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#0da6f2]"
							/>
						</div>
						<div>
							<label className="block text-xs font-semibold text-slate-700 mb-1">
								Phone Number
							</label>
							<input
								type="tel"
								required
								value={phone}
								onChange={(e) => setPhone(e.target.value)}
								placeholder="+251 911 ..."
								className="w-full rounded-lg border border-primary-100/70 bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#0da6f2]"
							/>
						</div>
					</div>

					{mode === "Physical Inspection" && (
						<div>
							<label className="block text-xs font-semibold text-slate-700 mb-1">
								Preferred Inspection Date
							</label>
							<input
								type="date"
								value={preferredDate}
								onChange={(e) => setPreferredDate(e.target.value)}
								className="w-full rounded-lg border border-primary-100/70 bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#0da6f2]"
							/>
						</div>
					)}

					<div>
						<label className="block text-xs font-semibold text-slate-700 mb-1">
							Scope & Notes
						</label>
						<textarea
							rows={3}
							value={notes}
							onChange={(e) => setNotes(e.target.value)}
							className="w-full rounded-lg border border-primary-100/70 bg-white px-3 py-2 text-xs focus:outline-none focus:border-[#0da6f2]"
						/>
					</div>

					{error && (
						<div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
							{error}
						</div>
					)}

					<div className="flex items-center justify-end gap-2.5 pt-2">
						<Button variant="ghost" size="sm" onClick={onClose}>
							Cancel
						</Button>
						<Button
							variant="primary"
							size="sm"
							type="submit"
							isLoading={submitting}
							className="btn-brand"
						>
							Confirm Submission
						</Button>
					</div>
				</form>
			)}
		</Modal>
	);
}