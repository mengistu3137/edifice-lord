import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuthStore } from "../../../stores/auth.store.js";
import {
	LayoutDashboard,
	Factory,
	Truck,
	PackageCheck,
	CalendarCheck,
	Store,
	Banknote,
	Users,
	History,
	Settings,
} from "lucide-react";

export function MobileNav() {
	const { user } = useAuthStore();
	const location = useLocation();

	const isSuperAdmin = user?.roles?.includes("SUPER_ADMIN");
	const isFactoryManager = user?.roles?.includes("FACTORY_MANAGER");
	const isBranchStaff =
		user?.roles?.includes("BRANCH_MANAGER") ||
		user?.roles?.includes("BRANCH_SUPERVISOR");

	const isPayrollContext = location.pathname.startsWith("/payroll");

	// =========================================================================
	// 1. Contextual Payroll Navigation (Active when on any /payroll/* route)
	// =========================================================================
	const payrollItems = [
		{
			label: "Payroll",
			to: "/payroll/runs",
			icon: Banknote,
			isActiveMatch: (pathname) =>
				pathname === "/payroll" || pathname.startsWith("/payroll/runs"),
		},
		{
			label: "Employees",
			to: "/payroll/employees",
			icon: Users,
			isActiveMatch: (pathname) => pathname.startsWith("/payroll/employees"),
		},
		{
			label: "Changes",
			to: "/payroll/changes",
			icon: History,
			isActiveMatch: (pathname) => pathname.startsWith("/payroll/changes"),
		},
		{
			label: "Settings",
			to: "/payroll/settings",
			icon: Settings,
			isActiveMatch: (pathname) => pathname.startsWith("/payroll/settings"),
		},
	];

	// =========================================================================
	// 2. Default Operational Navigation (Active outside of payroll)
	// =========================================================================
	const defaultItems = [
		{ label: "Home", to: "/dashboard", icon: LayoutDashboard, show: true },

		// Factory Manager shortcuts
		{
			label: "Production",
			to: "/production",
			icon: Factory,
			show: isSuperAdmin || isFactoryManager,
		},
		{
			label: "Delivery",
			to: "/distributions",
			icon: Truck,
			show: isFactoryManager,
		},

		// Branch Staff shortcuts
		{
			label: "Receive",
			to: "/receiving",
			icon: PackageCheck,
			show: isSuperAdmin || isBranchStaff,
		},
		{
			label: "Store Stock",
			to: "/inventory",
			icon: Store,
			show: isBranchStaff,
		},
		{
			label: "Daily Closing",
			to: "/daily-closing",
			icon: CalendarCheck,
			show: isSuperAdmin || isBranchStaff,
		},

		// One-tap direct access to Payroll for Super Admin / Owner
		{
			label: "Payroll",
			to: "/payroll/runs",
			icon: Banknote,
			show: isSuperAdmin,
		},
	];

	const activeItems = isPayrollContext
		? payrollItems
		: defaultItems.filter((i) => i.show);

	return (
		<nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-primary-100/60 z-30 px-2 py-1.5 flex items-center justify-around shadow-soft-xl">
			{activeItems.map((item) => {
				const Icon = item.icon;
				const isActive = item.isActiveMatch
					? item.isActiveMatch(location.pathname)
					: location.pathname === item.to ||
						location.pathname.startsWith(item.to + "/");

				return (
					<NavLink
						key={item.to}
						to={item.to}
						className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl text-[10px] font-bold transition-colors select-none ${
							isActive
								? "text-primary-600 bg-primary-50/80"
								: "text-text-secondary hover:text-text-primary"
						}`}
					>
						<Icon className="w-5 h-5 mb-0.5" />
						<span>{item.label}</span>
					</NavLink>
				);
			})}
		</nav>
	);
}