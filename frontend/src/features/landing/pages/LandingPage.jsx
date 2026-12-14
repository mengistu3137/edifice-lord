import React, { useState } from "react";
import { LandingHeader } from "../components/LandingHeader.jsx";
import { LandingHeroShowcase } from "../components/LandingHeroShowcase.jsx";
import { LandingPortfolioStats } from "../components/LandingPortfolioStats.jsx";
import { LandingExteriorsShowcase } from "../components/LandingExteriorsShowcase.jsx";
import { LandingSpacesShowcase } from "../components/LandingSpacesShowcase.jsx";
import { LandingInteriorsGallery } from "../components/LandingInteriorsGallery.jsx";
import { LandingVacancyGallery } from "../components/LandingVacancyGallery.jsx";
import { LandingFooter } from "../components/LandingFooter.jsx";
import { InquiryModal } from "../../inquiries/components/InquiryModal.jsx";
import { ResilientImage } from "../../../components/common/ResilientImage.jsx";
import { SHOWCASE_MEDIA } from "../../../utils/media.js";
import { mallEngine } from "../../../services/mallDataEngine.js";
import { Zap, Wind, ShieldCheck, Layers, PhoneCall } from "lucide-react";

const SCROLL_OFFSET = 88;

export function LandingPage() {
	const [featuredUnits] = useState(
		() => mallEngine.queryUnits({ featuredOnly: true, limit: 6 }).items,
	);
	const [activeUnit, setActiveUnit] = useState(() => featuredUnits[0] ?? null);
	const [currency, setCurrency] = useState("ETB");
	const [modalState, setModalState] = useState({
		open: false,
		mode: "Lease Request",
		unit: null,
	});

	const openInquiry = (mode, unit = activeUnit) => {
		setModalState({ open: true, mode, unit });
	};

	const scrollToAvailableUnits = () => {
		const el = document.getElementById("available-units");
		if (!el) return;
		const top =
			el.getBoundingClientRect().top + window.pageYOffset - SCROLL_OFFSET;
		window.scrollTo({ top, behavior: "smooth" });
	};

	return (
		<div className="min-h-screen bg-background text-text-primary antialiased flex flex-col selection:bg-[#0da6f2]/20 selection:text-[#023270]">
			{/* 1. Public Top Navigation */}
			<LandingHeader
				currency={currency}
				onCurrencyChange={setCurrency}
				onOpenTourModal={() => openInquiry("Physical Inspection", activeUnit)}
			/>

			{/* 2. Unobstructed Architectural Drone Hero Showcase */}
			<LandingHeroShowcase
				activeUnit={activeUnit}
				onScheduleInspection={(unit) =>
					openInquiry("Physical Inspection", unit)
				}
			/>

			{/* 3. Portfolio Statistics & Architectural Overview Band */}
			<LandingPortfolioStats />

			{/* 4. Architectural Exteriors & Four-Tower Destinations */}
			<LandingExteriorsShowcase onExploreBuilding={scrollToAvailableUnits} />

			{/* 5. Alternating Commercial Environments & Featured Spaces Spotlight */}
			<LandingSpacesShowcase
				featuredUnits={featuredUnits}
				currency={currency}
				onInspectUnit={(unit) => {
					setActiveUnit(unit);
					window.scrollTo({ top: 0, behavior: "smooth" });
				}}
				onLeaseRequest={(unit) => openInquiry("Lease Request", unit)}
				onExploreAll={scrollToAvailableUnits}
			/>

			{/* 6. Interiors & Campus Visual Gallery */}
			<LandingInteriorsGallery />

			{/* 7. Filterable Available Rental Units & Building Facilities */}
			<main className="w-full space-y-20 pb-20">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<LandingVacancyGallery
						currency={currency}
						onInspectUnit={(unit) => {
							setActiveUnit(unit);
							window.scrollTo({ top: 0, behavior: "smooth" });
						}}
						onLeaseRequest={(unit) => openInquiry("Lease Request", unit)}
						onTelegramInquiry={(unit) => openInquiry("Telegram Inquiry", unit)}
					/>
				</div>

				{/* 8. Building Infrastructure & Facilities Showcase */}
				<section
					id="infrastructure"
					aria-labelledby="infrastructure-heading"
					className="border-t border-primary-100/70 bg-surface py-16 lg:py-20"
				>
					<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
						<div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12">
							<div className="space-y-5">
								<div>
									<span className="text-xs font-bold uppercase tracking-wider text-[#0da6f2]">
										Facilities &amp; Engineering
									</span>
									<h2
										id="infrastructure-heading"
										className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#023270] sm:text-4xl"
									>
										Engineered for Enterprise Continuity
									</h2>
									<p className="mt-3 text-sm leading-relaxed text-text-secondary">
										Every floor is supported by centralized MEP systems, 24/7
										security operations, and transparent engineering governance.
									</p>
								</div>

								<div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-primary-100 bg-slate-900 shadow-soft-xl">
									<ResilientImage
										src={SHOWCASE_MEDIA.exteriors.glassTowers}
										alt="Edifice Lord commercial glass tower architecture"
										fallbackTitle="Edifice Lord Infrastructure"
										className="h-full w-full object-cover"
									/>
									<div
										aria-hidden="true"
										className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#01142e]/75 to-transparent"
									/>
									<span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-[#02132b]/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
										24/7 Facility Operations &amp; Smart BMS
									</span>
								</div>
							</div>

							<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
								<div className="rounded-2xl border border-primary-100/80 bg-background/60 p-6 shadow-soft space-y-2.5">
									<Zap className="w-5 h-5 text-[#0da6f2]" aria-hidden="true" />
									<h3 className="font-bold text-base text-[#023270]">
										100% Backup Power
									</h3>
									<p className="text-xs leading-relaxed text-text-secondary">
										Synchronized diesel generators and automatic transfer switches
										for uninterrupted operations across every retail and office floor.
									</p>
								</div>

								<div className="rounded-2xl border border-primary-100/80 bg-background/60 p-6 shadow-soft space-y-2.5">
									<Wind className="w-5 h-5 text-[#0da6f2]" aria-hidden="true" />
									<h3 className="font-bold text-base text-[#023270]">
										Chilled Water HVAC
									</h3>
									<p className="text-xs leading-relaxed text-text-secondary">
										Centralized cooling plant with individualized digital thermal
										BTU metering and balanced fresh-air distribution per tenant.
									</p>
								</div>

								<div className="rounded-2xl border border-primary-100/80 bg-background/60 p-6 shadow-soft space-y-2.5">
									<ShieldCheck
										className="w-5 h-5 text-emerald-600"
										aria-hidden="true"
									/>
									<h3 className="font-bold text-base text-[#023270]">
										Life Safety &amp; Security
									</h3>
									<p className="text-xs leading-relaxed text-text-secondary">
										NFPA fire sprinkler network, 24/7 smart card access control,
										and 4K perimeter surveillance across concourses and parking.
									</p>
								</div>

								<div className="rounded-2xl border border-primary-100/80 bg-background/60 p-6 shadow-soft space-y-2.5">
									<Layers className="w-5 h-5 text-[#023270]" aria-hidden="true" />
									<h3 className="font-bold text-base text-[#023270]">
										Fit-Out Rent Abatement
									</h3>
									<p className="text-xs leading-relaxed text-text-secondary">
										Tenant-financed capital expenditure is verified and credited
										against monthly rental dues via our structured ledger.
									</p>
								</div>
							</div>
						</div>
					</div>
				</section>
			</main>

			{/* 9. Contact CTA */}
			<section
				id="contact"
				className="py-14 bg-gradient-to-r from-[#023270] to-[#0a4796] text-white"
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
					<div>
						<h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
							Ready to Tour Your Commercial Premises?
						</h2>
						<p className="text-xs sm:text-sm text-slate-200 mt-1.5">
							Contact our on-site leasing executives to arrange an architectural
							walkthrough.
						</p>
					</div>
					<div className="flex flex-wrap items-center gap-3">
						<button
							type="button"
							onClick={() => openInquiry("Lease Request")}
							className="btn-accent px-5 py-3 rounded-xl text-xs font-bold cursor-pointer"
						>
							Submit Application
						</button>
						<a
							href="tel:+251911248910"
							className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 border border-white/25 text-white transition-colors"
						>
							<PhoneCall className="w-3.5 h-3.5 text-[#0da6f2]" />
							<span>Call Leasing Desk</span>
						</a>
					</div>
				</div>
			</section>

			{/* 10. Public Footer */}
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
