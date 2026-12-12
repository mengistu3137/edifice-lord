import React, { useEffect, useState } from "react";
import { mallEngine } from "../../../services/mallDataEngine.js";
import { SpatialHeroShowcase } from "../../units/components/SpatialHeroShowcase.jsx";
import { UnitRegistry10K } from "../../units/components/UnitRegistry10K.jsx";
import { VacancyPortal } from "../../units/components/VacancyPortal.jsx";
import { FitOutLedger } from "../../fitouts/components/FitOutLedger.jsx";
import { LeaseArrearsTracker } from "../../leases/components/LeaseArrearsTracker.jsx";
import { InquiryModal } from "../../inquiries/components/InquiryModal.jsx";

export function DashboardPage() {
	const [summary, setSummary] = useState(null);
	const [featuredUnits, setFeaturedUnits] = useState([]);
	const [activeUnit, setActiveUnit] = useState(null);
	const [modalState, setModalState] = useState({
		open: false,
		mode: "Lease Request",
		unit: null,
	});

	const refreshData = () => {
		const s = mallEngine.getPortfolioSummary();
		setSummary(s);
		const featured = mallEngine.queryUnits({ featuredOnly: true, limit: 6 });
		setFeaturedUnits(featured.items);
		if (!activeUnit && featured.items.length > 0) {
			setActiveUnit(featured.items[0]);
		}
	};

	useEffect(() => {
		refreshData();
	}, []);

	return (
		<div className="space-y-12">
			{/* 1. Spatial 3D Multi-Axis Showcase */}
			{activeUnit && (
				<SpatialHeroShowcase
					featuredUnits={featuredUnits}
					activeUnit={activeUnit}
					onSelectUnit={setActiveUnit}
					onApplyLease={(unit) =>
						setModalState({ open: true, mode: "Lease Request", unit })
					}
					onScheduleInspection={(unit) =>
						setModalState({ open: true, mode: "Physical Inspection", unit })
					}
				/>
			)}

			{/* 2. Public Vacancy & Investor Portal */}
			<VacancyPortal
				onInspectUnit={(unit) => {
					setActiveUnit(unit);
					window.scrollTo({ top: 0, behavior: "smooth" });
				}}
				onLeaseRequest={(unit) =>
					setModalState({ open: true, mode: "Lease Request", unit })
				}
				onTelegramInquiry={(unit) =>
					setModalState({ open: true, mode: "Telegram Inquiry", unit })
				}
			/>

			{/* 3. 10,000-Unit Enterprise Asset Registry */}
			<UnitRegistry10K
				summary={summary}
				onInspectUnit={(unit) => {
					setActiveUnit(unit);
					window.scrollTo({ top: 0, behavior: "smooth" });
				}}
				onDataMutated={refreshData}
			/>

			{/* 4. Capital Recovery & Rent Credit Ledger */}
			<FitOutLedger onDataMutated={refreshData} />

			{/* 5. Treasury Compliance & Lease Arrears */}
			<LeaseArrearsTracker onDataMutated={refreshData} />

			{/* Unified Inquiry Modal */}
			<InquiryModal
				open={modalState.open}
				mode={modalState.mode}
				unit={modalState.unit}
				onClose={() =>
					setModalState({ open: false, mode: "Lease Request", unit: null })
				}
				onSubmitted={() => refreshData()}
			/>
		</div>
	);
}