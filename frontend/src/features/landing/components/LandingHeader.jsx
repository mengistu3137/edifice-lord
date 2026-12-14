// frontend/src/features/landing/components/LandingHeader.jsx
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../../../components/common/Logo.jsx";
import {
	ArrowRight,
	CalendarCheck,
	Globe,
	Lock,
	MapPin,
	Menu,
	PhoneCall,
	Send,
	X,
} from "lucide-react";

/**
 * Navigation items.
 * - `target` is the id of an EXISTING section on the landing page.
 * - `optional` items only render when their target exists in the DOM, so the
 *   header never shows a dead link (About has no section yet).
 */
const NAV_ITEMS = [
	{ id: "home", label: "Home", target: null },
	{
		id: "available-units",
		label: "Available Spaces",
		target: "available-units",
	},
	{ id: "building", label: "Building", target: "spatial-tour" },
	{ id: "facilities", label: "Facilities", target: "infrastructure" },
	{ id: "about", label: "About", target: "about", optional: true },
	{ id: "contact", label: "Contact", target: "contact" },
];

const SCROLL_OFFSET = 76; // height of the sticky main bar + breathing room
const SPY_LINE = SCROLL_OFFSET + 40;

const prefersReducedMotion = () =>
	typeof window !== "undefined" &&
	window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function scrollBehavior() {
	return prefersReducedMotion() ? "auto" : "smooth";
}

function CurrencySwitch({ currency, onCurrencyChange, size = "sm" }) {
	const pad = size === "md" ? "px-3 py-1.5 text-xs" : "px-2 py-0.5 text-[10px]";
	const options = [
		{ code: "ETB", label: "ETB" },
		{ code: "USD", label: "USD ($)" },
	];
	return (
		<div
			role="group"
			aria-label="Display currency"
			className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/10 p-0.5"
		>
			<Globe className="ml-1 h-3 w-3 text-[#0da6f2]" aria-hidden="true" />
			{options.map((o) => (
				<button
					key={o.code}
					type="button"
					aria-pressed={currency === o.code}
					onClick={() => onCurrencyChange(o.code)}
					className={`cursor-pointer rounded font-extrabold transition-colors ${pad} ${
						currency === o.code
							? "bg-[#0da6f2] text-white"
							: "text-slate-300 hover:text-white"
					}`}
				>
					{o.label}
				</button>
			))}
		</div>
	);
}

export function LandingHeader({
	currency = "ETB",
	onCurrencyChange,
	onOpenTourModal,
}) {
	const [activeId, setActiveId] = useState("home");
	const [isScrolled, setIsScrolled] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const [presentOptional, setPresentOptional] = useState({});

	const toggleRef = useRef(null);
	const drawerRef = useRef(null);

	const items = NAV_ITEMS.filter(
		(item) => !item.optional || presentOptional[item.id],
	);

	/* ── Scroll state: solid background + scroll-spy active item ── */
	useEffect(() => {
		let ticking = false;

		const update = () => {
			ticking = false;
			const y = window.scrollY;
			setIsScrolled(y > 20);

			// Detect optional sections that exist now (e.g. About after later phases)
			const nextPresent = {};
			NAV_ITEMS.forEach((item) => {
				if (item.optional) {
					nextPresent[item.id] = !!document.getElementById(item.target);
				}
			});
			setPresentOptional((prev) =>
				JSON.stringify(prev) === JSON.stringify(nextPresent)
					? prev
					: nextPresent,
			);

			let current = "home";
			if (y >= 80) {
				NAV_ITEMS.forEach((item) => {
					if (!item.target) return;
					if (item.optional && !nextPresent[item.id]) return;
					const el = document.getElementById(item.target);
					if (el && el.getBoundingClientRect().top <= SPY_LINE) {
						current = item.id;
					}
				});
				const atBottom =
					window.innerHeight + y >= document.documentElement.scrollHeight - 4;
				if (atBottom && document.getElementById("contact")) current = "contact";
			}
			setActiveId(current);
		};

		const onScroll = () => {
			if (!ticking) {
				ticking = true;
				window.requestAnimationFrame(update);
			}
		};

		update();
		const settle = window.setTimeout(update, 600); // after data-driven sections mount
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			window.clearTimeout(settle);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);

	/* ── Navigation ── */
	const goTo = useCallback((item) => {
		if (!item.target) {
			window.scrollTo({ top: 0, behavior: scrollBehavior() });
			return;
		}
		const el = document.getElementById(item.target);
		if (!el) return;
		const top =
			el.getBoundingClientRect().top + window.pageYOffset - SCROLL_OFFSET;
		window.scrollTo({ top, behavior: scrollBehavior() });
	}, []);

	const handleNavClick = (e, item) => {
		// Let the browser handle new-tab / modified clicks
		if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
			return;
		e.preventDefault();
		setActiveId(item.id);
		setMobileOpen(false);
		goTo(item);
	};

	const exploreSpaces = () => {
		setMobileOpen(false);
		goTo(NAV_ITEMS.find((i) => i.id === "available-units"));
	};

	const openTour = () => {
		setMobileOpen(false);
		if (onOpenTourModal) onOpenTourModal();
	};

	/* ── Mobile drawer: scroll lock, Escape, focus trap, resize close ── */
	const closeDrawer = useCallback(() => {
		setMobileOpen(false);
		toggleRef.current?.focus();
	}, []);

	useEffect(() => {
		if (!mobileOpen) return undefined;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const focusables = () =>
			drawerRef.current
				? Array.from(
						drawerRef.current.querySelectorAll(
							"a[href], button:not([disabled])",
						),
					)
				: [];
		focusables()[0]?.focus();

		const onKeyDown = (e) => {
			if (e.key === "Escape") {
				e.preventDefault();
				closeDrawer();
				return;
			}
			if (e.key !== "Tab") return;
			const nodes = [toggleRef.current, ...focusables()].filter(Boolean);
			if (nodes.length === 0) return;
			const first = nodes[0];
			const last = nodes[nodes.length - 1];
			if (e.shiftKey && document.activeElement === first) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && document.activeElement === last) {
				e.preventDefault();
				first.focus();
			}
		};

		const onResize = () => {
			if (window.innerWidth >= 1024) setMobileOpen(false);
		};

		document.addEventListener("keydown", onKeyDown);
		window.addEventListener("resize", onResize);
		return () => {
			document.body.style.overflow = previousOverflow;
			document.removeEventListener("keydown", onKeyDown);
			window.removeEventListener("resize", onResize);
		};
	}, [mobileOpen, closeDrawer]);

	const hrefFor = (item) => (item.target ? `#${item.target}` : "/");

	return (
		<>
			{/* ── Utility ribbon (scrolls away; main bar below stays sticky) ── */}
			<div className="border-b border-white/10 bg-[#01142e] px-4 py-1.5 text-[11px] text-slate-300 sm:px-6 lg:px-8">
				<div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
					<div className="flex items-center gap-4">
						<span className="hidden items-center gap-1.5 font-medium sm:flex">
							<MapPin
								className="h-3.5 w-3.5 text-[#0da6f2]"
								aria-hidden="true"
							/>
							<span>Bole Commercial Corridor, Addis Ababa</span>
						</span>
						<span className="hidden text-white/20 md:inline" aria-hidden="true">
							|
						</span>
						<div className="flex items-center gap-2">
							<span className="text-slate-400">Leasing Hotline:</span>
							<a
								href="tel:9727"
								className="inline-flex items-center gap-1 font-mono font-bold text-white transition-colors hover:text-[#0da6f2]"
							>
								<PhoneCall
									className="h-3 w-3 text-[#0da6f2]"
									aria-hidden="true"
								/>
								<span>9727 / +251 911 248 910</span>
							</a>
						</div>
					</div>

					<div className="flex items-center gap-4">
						<a
							href="https://t.me/EdificeLordLeasing"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
						>
							<Send className="h-3 w-3 text-[#0da6f2]" aria-hidden="true" />
							<span className="hidden sm:inline">Telegram Concierge</span>
							<span className="sr-only sm:hidden">Telegram</span>
						</a>
						{onCurrencyChange && (
							<>
								<span className="text-white/20" aria-hidden="true">
									|
								</span>
								<CurrencySwitch
									currency={currency}
									onCurrencyChange={onCurrencyChange}
								/>
							</>
						)}
					</div>
				</div>
			</div>

			{/* ── Main navigation bar ── */}
			<header
				className={`sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-300 ${
					isScrolled
						? "border-b border-white/10 bg-[#02132b]/85 shadow-soft-xl backdrop-blur-xl"
						: "border-b border-transparent bg-[#02132b]"
				}`}
			>
				<div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
					{/* Brand */}
					<Link
						to="/"
						aria-label="Edifice Lord home"
						onClick={(e) => {
							if (window.location.pathname === "/") {
								e.preventDefault();
								setActiveId("home");
								goTo(NAV_ITEMS[0]);
							}
						}}
						className="flex shrink-0 items-center rounded-lg"
					>
						<Logo size="md" showName={true} tone="light" />
					</Link>

					{/* Desktop navigation */}
					<nav aria-label="Primary" className="hidden lg:block">
						<ul className="flex items-center gap-0.5">
							{items.map((item) => {
								const isActive = activeId === item.id;
								return (
									<li key={item.id}>
										<a
											href={hrefFor(item)}
											onClick={(e) => handleNavClick(e, item)}
											aria-current={isActive ? "page" : undefined}
											className={`relative block rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-colors ${
												isActive
													? "text-white"
													: "text-slate-300 hover:bg-white/10 hover:text-white"
											}`}
										>
											{item.label}
											<span
												aria-hidden="true"
												className={`absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-[#0da6f2] transition-opacity duration-200 ${
													isActive ? "opacity-100" : "opacity-0"
												}`}
											/>
										</a>
									</li>
								);
							})}
						</ul>
					</nav>

					{/* Actions */}
					<div className="flex items-center gap-2 sm:gap-2.5">
						{onOpenTourModal && (
							<button
								type="button"
								onClick={openTour}
								className="hidden cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 xl:inline-flex"
							>
								<CalendarCheck
									className="h-3.5 w-3.5 text-[#0da6f2]"
									aria-hidden="true"
								/>
								<span>Schedule VIP Tour</span>
							</button>
						)}

						<Link
							to="/login"
							className="hidden items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white md:inline-flex"
						>
							<Lock className="h-3.5 w-3.5 text-[#0da6f2]" aria-hidden="true" />
							<span>Staff Portal</span>
						</Link>

						<button
							type="button"
							onClick={exploreSpaces}
							className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0da6f2] px-4 py-2 text-xs font-bold text-white shadow-soft transition-all duration-200 hover:bg-[#0284c7] sm:text-[13px]"
						>
							<span>Explore Spaces</span>
							<ArrowRight
								className="hidden h-3.5 w-3.5 sm:block"
								aria-hidden="true"
							/>
						</button>

						<button
							ref={toggleRef}
							type="button"
							onClick={() => (mobileOpen ? closeDrawer() : setMobileOpen(true))}
							aria-expanded={mobileOpen}
							aria-controls="landing-mobile-nav"
							aria-label={
								mobileOpen ? "Close navigation menu" : "Open navigation menu"
							}
							className="cursor-pointer rounded-xl p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
						>
							{mobileOpen ? (
								<X className="h-6 w-6" aria-hidden="true" />
							) : (
								<Menu className="h-6 w-6" aria-hidden="true" />
							)}
						</button>
					</div>
				</div>

				{/* ── Mobile / tablet drawer ── */}
				{mobileOpen && (
					<>
						<div
							className="fixed inset-0 top-16 -z-10 bg-[#01142e]/60 lg:hidden"
							aria-hidden="true"
							onClick={closeDrawer}
						/>
						<div
							ref={drawerRef}
							id="landing-mobile-nav"
							role="dialog"
							aria-modal="true"
							aria-label="Navigation menu"
							className="animate-menu-in absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-white/10 bg-[#02132b] px-4 pb-5 pt-3 shadow-soft-xl lg:hidden"
						>
							<nav aria-label="Primary mobile">
								<ul className="space-y-1">
									{items.map((item) => {
										const isActive = activeId === item.id;
										return (
											<li key={item.id}>
												<a
													href={hrefFor(item)}
													onClick={(e) => handleNavClick(e, item)}
													aria-current={isActive ? "page" : undefined}
													className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors ${
														isActive
															? "bg-white/10 text-white"
															: "text-slate-200 hover:bg-white/5"
													}`}
												>
													<span>{item.label}</span>
													{isActive && (
														<span
															aria-hidden="true"
															className="h-1.5 w-1.5 rounded-full bg-[#0da6f2]"
														/>
													)}
												</a>
											</li>
										);
									})}
								</ul>
							</nav>

							<div className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
								<button
									type="button"
									onClick={exploreSpaces}
									className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0da6f2] py-3 text-sm font-bold text-white transition-colors hover:bg-[#0284c7]"
								>
									<span>Explore Spaces</span>
									<ArrowRight className="h-4 w-4" aria-hidden="true" />
								</button>

								{onOpenTourModal && (
									<button
										type="button"
										onClick={openTour}
										className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
									>
										<CalendarCheck
											className="h-4 w-4 text-[#0da6f2]"
											aria-hidden="true"
										/>
										<span>Schedule VIP Tour</span>
									</button>
								)}

								<Link
									to="/login"
									onClick={() => setMobileOpen(false)}
									className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5"
								>
									<Lock className="h-4 w-4 text-[#0da6f2]" aria-hidden="true" />
									<span>Staff Portal</span>
								</Link>

								{onCurrencyChange && (
									<div className="flex items-center justify-between pt-1 text-xs text-slate-300">
										<span>Currency</span>
										<CurrencySwitch
											currency={currency}
											onCurrencyChange={onCurrencyChange}
											size="md"
										/>
									</div>
								)}
							</div>
						</div>
					</>
				)}
			</header>
		</>
	);
}
