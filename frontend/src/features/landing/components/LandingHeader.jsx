import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../../../components/common/Logo.jsx";
import {
	Compass,
	Building2,
	PhoneCall,
	Search,
	Send,
	Lock,
	Menu,
	X,
	ExternalLink,
	ShieldCheck,
} from "lucide-react";

const NAV_TABS = [
	{ id: "available-units", label: "Available Spaces", icon: Building2 },
	{ id: "spatial-tour", label: "3D Spatial Inspection", icon: Compass },
	{ id: "infrastructure", label: "Infrastructure", icon: ShieldCheck },
	{ id: "contact", label: "Leasing Desk", icon: PhoneCall },
];

export function LandingHeader() {
	const [activeTab, setActiveTab] = useState("available-units");
	const [isScrolled, setIsScrolled] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	// Detect scroll to adjust Acrylic shadow & blur depth (Microsoft Fluent behavior)
	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const handleScrollToSection = (e, sectionId) => {
		e.preventDefault();
		setActiveTab(sectionId);
		setMobileMenuOpen(false);
		const element = document.getElementById(sectionId);
		if (element) {
			const headerOffset = 70;
			const elementPosition = element.getBoundingClientRect().top;
			const offsetPosition =
				elementPosition + window.pageYOffset - headerOffset;
			window.scrollTo({
				top: offsetPosition,
				behavior: "smooth",
			});
		}
	};

	return (
		<header
			className={`sticky top-0 z-50 w-full transition-all duration-200 select-none ${
				isScrolled
					? "bg-white/85 dark:bg-[#02132b]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/10 shadow-sm"
					: "bg-white/95 dark:bg-[#02132b]/95 backdrop-blur-md border-b border-slate-200/50 dark:border-white/5"
			}`}
		>
			<div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
				{/* ── Left: Edge-style Brand Anchor ── */}
				<div className="flex items-center gap-6 shrink-0">
					<Link
						to="/"
						className="flex items-center group transition-transform active:scale-[0.98]"
					>
						<Logo size="md" showName={true} />
					</Link>

					{/* Microsoft Edge Split Separator */}
					<div className="hidden xl:block h-5 w-[1px] bg-slate-200 dark:bg-white/15" />

					{/* Edge Quick Search Trigger */}
					<button
						type="button"
						onClick={(e) => handleScrollToSection(e, "available-units")}
						className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100/70 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200/60 dark:border-white/10 text-xs text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
					>
						<Search className="w-3.5 h-3.5 text-[#0da6f2]" />
						<span>Search 10,000 units...</span>
						<kbd className="font-mono text-[10px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded shadow-2xs text-slate-400">
							Ctrl+K
						</kbd>
					</button>
				</div>

				{/* ── Center: Edge Horizontal Command Tab Strip ── */}
				<nav
					aria-label="Microsoft Fluent Command Navigation"
					className="hidden lg:flex items-center gap-1 bg-slate-100/60 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 rounded-xl p-1"
				>
					{NAV_TABS.map((tab) => {
						const Icon = tab.icon;
						const isActive = activeTab === tab.id;
						return (
							<a
								key={tab.id}
								href={`#${tab.id}`}
								onClick={(e) => handleScrollToSection(e, tab.id)}
								className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
									isActive
										? "bg-white dark:bg-[#023270] text-[#023270] dark:text-white shadow-2xs font-bold"
										: "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10"
								}`}
							>
								<Icon
									className={`w-3.5 h-3.5 ${
										isActive ? "text-[#0da6f2]" : "text-slate-400"
									}`}
								/>
								<span>{tab.label}</span>

								{/* Fluent Active Indicator Pill */}
								{isActive && (
									<span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#0da6f2] rounded-full" />
								)}
							</a>
						);
					})}
				</nav>

				{/* ── Right: Edge Fluent Action Toolbar ── */}
				<div className="flex items-center gap-2 sm:gap-2.5">
					{/* Telegram Channel Ghost Button */}
					<a
						href="https://t.me/EdificeLordLeasing"
						target="_blank"
						rel="noopener noreferrer"
						className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200/70 dark:border-white/10 transition-colors"
						title="Open Telegram Channel"
					>
						<Send className="w-3.5 h-3.5 text-[#0da6f2]" />
						<span className="hidden md:inline">Telegram Desk</span>
					</a>

					{/* Microsoft Edge Style Staff Portal Pill */}
					<Link
						to="/login"
						className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white transition-all duration-150 cursor-pointer hover:brightness-110 active:scale-[0.98] shadow-sm"
						style={{
							background:
								"linear-gradient(135deg, #023270 0%, #0a4796 50%, #0da6f2 100%)",
						}}
					>
						<Lock className="w-3.5 h-3.5" />
						<span>Staff Portal</span>
					</Link>

					{/* Mobile Hamburger (Edge style) */}
					<button
						type="button"
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
						aria-label="Toggle navigation menu"
					>
						{mobileMenuOpen ? (
							<X className="w-5 h-5" />
						) : (
							<Menu className="w-5 h-5" />
						)}
					</button>
				</div>
			</div>

			{/* ── Mobile Edge Drawer Navigation ── */}
			{mobileMenuOpen && (
				<div className="lg:hidden border-t border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-[#02132b]/95 backdrop-blur-xl px-4 py-3 space-y-1 shadow-lg animate-menu-in">
					{NAV_TABS.map((tab) => {
						const Icon = tab.icon;
						const isActive = activeTab === tab.id;
						return (
							<a
								key={tab.id}
								href={`#${tab.id}`}
								onClick={(e) => handleScrollToSection(e, tab.id)}
								className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
									isActive
										? "bg-[#0da6f2]/10 text-[#023270] dark:text-[#0da6f2] font-bold"
										: "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
								}`}
							>
								<Icon className="w-4 h-4 text-[#0da6f2]" />
								<span>{tab.label}</span>
							</a>
						);
					})}

					<div className="pt-2 mt-2 border-t border-slate-200/60 dark:border-white/10 flex items-center justify-between">
						<a
							href="https://t.me/EdificeLordLeasing"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 py-1"
						>
							<Send className="w-3.5 h-3.5 text-[#0da6f2]" />
							<span>Telegram Desk</span>
						</a>
						<span className="text-[10px] text-slate-400 font-mono">
							EdificeLord v1.0
						</span>
					</div>
				</div>
			)}
		</header>
	);
}