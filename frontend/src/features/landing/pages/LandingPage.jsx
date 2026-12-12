import React, { useEffect, useState } from "react";
import { LandingHeader } from "../components/LandingHeader.jsx";
import { LandingHeroShowcase } from "../components/LandingHeroShowcase.jsx";
import { LandingVacancyGallery } from "../components/LandingVacancyGallery.jsx";
import { LandingFooter } from "../components/LandingFooter.jsx";
import { InquiryModal } from "../../inquiries/components/InquiryModal.jsx";
import { mallEngine } from "../../../services/mallDataEngine.js";
import { Zap, Wind, ShieldCheck, Layers, PhoneCall } from "lucide-react";

export function LandingPage() {
	const [featuredUnits, setFeaturedUnits] = useState([]);
	const [activeUnit, setActiveUnit] = useState(null);
	const [modalState, setModalState] = useState({
		open: false,
		mode: "Lease Request",
		unit: null,
	});

	useEffect(() => {
		const featured = mallEngine.queryUnits({ featuredOnly: true, limit: 6 });
		setFeaturedUnits(featured.items);
		if (featured.items.length > 0) {
			setActiveUnit(featured.items[0]);
		}
	}, []);

	const openInquiry = (mode, unit = activeUnit) => {
		setModalState({ open: true, mode, unit });
	};

	return (
		<div className="min-h-screen bg-background text-text-primary antialiased flex flex-col selection:bg-[#0da6f2]/20 selection:text-[#023270]">
			{/* 1. Public Top Navigation */}
			<LandingHeader />

			{/* 2. Interactive Spatial 3D Multi-Axis Hero Showcase (Edge Tab Style) */}
			<LandingHeroShowcase
				featuredUnits={featuredUnits}
				activeUnit={activeUnit}
				onSelectUnit={setActiveUnit}
				onApplyLease={(unit) => openInquiry("Lease Request", unit)}
				onScheduleInspection={(unit) =>
					openInquiry("Physical Inspection", unit)
				}
			/>

			{/* 3. Filterable Vacancy Showcase Gallery (End-User View) */}
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-16">
				<LandingVacancyGallery
					onInspectUnit={(unit) => {
						setActiveUnit(unit);
						window.scrollTo({ top: 0, behavior: "smooth" });
					}}
					onLeaseRequest={(unit) => openInquiry("Lease Request", unit)}
					onTelegramInquiry={(unit) => openInquiry("Telegram Inquiry", unit)}
				/>

				{/* 4. Building Infrastructure Highlights */}
				<section id="infrastructure" className="pt-4">
					<div className="text-center max-w-2xl mx-auto mb-10">
						<span className="text-xs font-bold text-[#0da6f2] uppercase tracking-wider">
							Infrastructure
						</span>
						<h2 className="text-2xl sm:text-3xl font-extrabold text-[#023270] tracking-tight mt-1">
							Engineered for Enterprise Continuity
						</h2>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
						<div className="rounded-2xl border border-primary-100/80 bg-surface p-5 shadow-soft space-y-2">
							<Zap className="w-5 h-5 text-[#0da6f2]" />
							<h3 className="font-bold text-sm text-[#023270]">
								100% Backup Power
							</h3>
							<p className="text-xs text-text-secondary">
								Synchronized diesel generators and automatic transfer switches
								for uninterrupted operations.
							</p>
						</div>
						<div className="rounded-2xl border border-primary-100/80 bg-surface p-5 shadow-soft space-y-2">
							<Wind className="w-5 h-5 text-[#0da6f2]" />
							<h3 className="font-bold text-sm text-[#023270]">
								Chilled Water HVAC
							</h3>
							<p className="text-xs text-text-secondary">
								Centralized cooling plant with individualized digital thermal
								BTU metering per tenant.
							</p>
						</div>
						<div className="rounded-2xl border border-primary-100/80 bg-surface p-5 shadow-soft space-y-2">
							<ShieldCheck className="w-5 h-5 text-emerald-600" />
							<h3 className="font-bold text-sm text-[#023270]">
								Life Safety & Security
							</h3>
							<p className="text-xs text-text-secondary">
								NFPA fire sprinkler network, 24/7 smart card access control, and
								4K perimeter surveillance.
							</p>
						</div>
						<div className="rounded-2xl border border-primary-100/80 bg-surface p-5 shadow-soft space-y-2">
							<Layers className="w-5 h-5 text-[#023270]" />
							<h3 className="font-bold text-sm text-[#023270]">
								Fit-Out Rent Abatement
							</h3>
							<p className="text-xs text-text-secondary">
								Tenant-financed capital expenditure is credited against monthly
								rental dues via structured ledger.
							</p>
						</div>
					</div>
				</section>
			</main>

			{/* 5. Contact CTA */}
			<section
				id="contact"
				className="py-12 bg-gradient-to-r from-[#023270] to-[#0a4796] text-white"
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
					<div>
						<h2 className="text-2xl font-extrabold tracking-tight">
							Ready to Tour Your Commercial Premises?
						</h2>
						<p className="text-xs sm:text-sm text-slate-200 mt-1">
							Contact our on-site leasing executives to arrange an architectural
							walkthrough.
						</p>
					</div>
					<div className="flex items-center gap-3">
						<button
							type="button"
							onClick={() => openInquiry("Lease Request")}
							className="btn-accent px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
						>
							Submit Application
						</button>
						<a
							href="tel:+251911248910"
							className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 border border-white/25 text-white transition-colors"
						>
							<PhoneCall className="w-3.5 h-3.5 text-[#0da6f2]" />
							<span>Call Leasing Desk</span>
						</a>
					</div>
				</div>
			</section>

			{/* 6. Public Footer */}
			<LandingFooter />

			{/* Unified Inquiry Modal */}
			<InquiryModal
				open={modalState.open}
				mode={modalState.mode}
				unit={modalState.unit}
				onClose={() =>
					setModalState({ open: false, mode: "Lease Request", unit: null })
				}
				onSubmitted={() => {}}
			/>
		</div>
	);
}
export const ROLES = Object.freeze({
	SUPER_ADMIN: "SUPER_ADMIN",
	PROPERTY_MANAGER: "PROPERTY_MANAGER",
	LEASING_OFFICER: "LEASING_OFFICER",
	TREASURY_OFFICER: "TREASURY_OFFICER",
	FACILITY_ENGINEER: "FACILITY_ENGINEER",
});

export const UNIT_STATUS = Object.freeze({
	AVAILABLE: "Available / Move-In Ready",
	OCCUPIED_PAID: "Occupied - Paid",
	OCCUPIED_ARREARS: "Occupied - Overdue / Arrears",
	FIT_OUT: "Fit-Out Phase / Tenant Finishing",
	MAINTENANCE: "Under Maintenance / Inspection",
});

export const STORAGE_KEYS = Object.freeze({
	REFRESH_TOKEN: "edifice_lord_refresh_token",
	AUTH_USER: "edifice_lord_auth_user",
});