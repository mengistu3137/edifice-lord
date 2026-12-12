import React from "react";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "../../../stores/auth.store.js";

import Logo from "../../../components/common/Logo.jsx";
import {
	LayoutDashboard,
	Compass,
	Building,
	KeyRound,
	Hammer,
	Receipt,
	User,
} from "lucide-react";
import { useUiStore } from "../../../stores/ui.stores.js";

export function Sidebar() {
	const { user } = useAuthStore();
	const { isSidebarOpen } = useUiStore();

	const navItems = [
		{ label: "Executive Dashboard", to: "/dashboard", icon: LayoutDashboard },
		{ label: "Spatial 3D Showcase", to: "/showcase", icon: Compass },
		{ label: "10K Unit Registry", to: "/registry", icon: Building },
		{ label: "Available Spaces", to: "/vacancies", icon: KeyRound },
		{ label: "Tenant Fit-Outs", to: "/fitouts", icon: Hammer },
		{ label: "Leases & Arrears", to: "/leases", icon: Receipt },
	];

	const fullName =
		`${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
		user?.name ||
		user?.email ||
		"Property Manager";

	return (
		<aside
			className={`hidden lg:flex flex-col bg-surface border-r border-primary-100/70 h-full shrink-0 transition-all duration-200 overflow-hidden ${
				isSidebarOpen ? "w-64" : "w-20"
			}`}
		>
			<div className="h-16 flex items-center px-4 border-b border-primary-100/70 shrink-0">
				<NavLink to="/dashboard" className="flex items-center">
					<Logo size="md" showName={isSidebarOpen} />
				</NavLink>
			</div>

			<nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-hidden">
				{navItems.map((item) => {
					const Icon = item.icon;
					return (
						<NavLink
							key={item.to}
							to={item.to}
							className={({ isActive }) =>
								`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
									isActive
										? "bg-[#023270] text-white shadow-soft"
										: "text-text-secondary hover:text-[#023270] hover:bg-primary-50/70"
								}`
							}
							title={!isSidebarOpen ? item.label : undefined}
						>
							<Icon className="w-4 h-4 shrink-0" />
							{isSidebarOpen && <span className="truncate">{item.label}</span>}
						</NavLink>
					);
				})}
			</nav>

			{isSidebarOpen && (
				<div className="p-3.5 border-t border-primary-100/70 bg-primary-50/30 shrink-0">
					<NavLink
						to="/profile"
						className="flex items-center justify-between text-left hover:opacity-85 transition-opacity"
					>
						<div className="min-w-0">
							<p className="text-xs font-bold text-text-primary truncate">
								{fullName}
							</p>
							<span className="text-[10px] font-bold text-[#0da6f2] uppercase tracking-wider block">
								{user?.roles?.[0] || "Property Admin"}
							</span>
						</div>
						<User className="w-4 h-4 text-text-secondary shrink-0" />
					</NavLink>
				</div>
			)}
		</aside>
	);
}