import React from "react";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "../../../stores/auth.store.js";
import { useUiStore } from "../../../stores/ui.store.js";
import Logo from "../../../components/common/Logo.jsx";
import {
  LayoutDashboard,
  Factory,
  Truck,
  PackageCheck,
  Store,
  CalendarCheck,
  BarChart3,
  Boxes,
  Layers,
  MapPin,
  Users,
  User,
  Banknote,
  UserCheck,
  History,
  SlidersHorizontal,
} from "lucide-react";

export function Sidebar() {
  const { user } = useAuthStore();
  const { isSidebarOpen } = useUiStore();

  const isSuperAdmin = user?.roles?.includes("SUPER_ADMIN");
  const isFactoryManager = user?.roles?.includes("FACTORY_MANAGER");
  const isBranchStaff =
    user?.roles?.includes("BRANCH_MANAGER") ||
    user?.roles?.includes("BRANCH_SUPERVISOR");

  const navItems = [
    { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard, show: true },
    {
      label: "Production",
      to: "/production",
      icon: Factory,
      show: isSuperAdmin || isFactoryManager,
    },
    {
      label: "Distributions",
      to: "/distributions",
      icon: Truck,
      show: isSuperAdmin || isFactoryManager,
    },
    {
      label: "Receiving",
      to: "/receiving",
      icon: PackageCheck,
      show: isSuperAdmin || isBranchStaff,
    },
    {
      label: "Branch Stock",
      to: "/inventory",
      icon: Store,
      show: isSuperAdmin || isBranchStaff,
    },
    {
      label: "Daily Closing",
      to: "/daily-closing",
      icon: CalendarCheck,
      show: isSuperAdmin || isBranchStaff,
    },

    // Reports strictly for Super Admin
    {
      label: "Business Reports",
      to: "/reports",
      icon: BarChart3,
      show: isSuperAdmin,
    },

    // Payroll Management (Super Admin only)
    {
      label: "Payroll Runs",
      to: "/payroll/runs",
      icon: Banknote,
      show: isSuperAdmin,
    },
    {
      label: "Payroll Employees",
      to: "/payroll/employees",
      icon: UserCheck,
      show: isSuperAdmin,
    },
    {
      label: "Payroll Changes",
      to: "/payroll/changes",
      icon: History,
      show: isSuperAdmin,
    },
    {
      label: "Payroll Settings",
      to: "/payroll/settings",
      icon: SlidersHorizontal,
      show: isSuperAdmin,
    },

    // Admin Configurations
    {
      label: "Products",
      to: "/products",
      icon: Boxes,
      show: isSuperAdmin,
    },
    {
      label: "Categories",
      to: "/categories",
      icon: Layers,
      show: isSuperAdmin,
    },
    {
      label: "Retail Branches",
      to: "/branches",
      icon: MapPin,
      show: isSuperAdmin,
    },
    {
      label: "Factory",
      to: "/factories",
      icon: Factory,
      show: isSuperAdmin,
    },
    {
      label: "Staff Management",
      to: "/users",
      icon: Users,
      show: isSuperAdmin,
    },
  ];

  const fullName =
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
    user?.name ||
    user?.email ||
    "User";

  return (
    <aside
      className={`hidden lg:flex flex-col bg-surface border-r border-primary-100/60 h-full shrink-0 transition-all duration-200 overflow-hidden ${
        isSidebarOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center px-4 border-b border-primary-100/60 shrink-0">
        <NavLink to="/dashboard" className="flex items-center">
          <Logo size="md" showName={isSidebarOpen} />
        </NavLink>
      </div>

      {/* Scrollable Navigation List */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-hidden">
        {navItems
          .filter((item) => item.show)
          .map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                    isActive
                      ? "bg-primary-600 text-white shadow-soft"
                      : "text-text-secondary hover:text-text-primary hover:bg-primary-50/60"
                  }`
                }
                title={!isSidebarOpen ? item.label : undefined}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {isSidebarOpen && (
                  <span className="truncate">{item.label}</span>
                )}
              </NavLink>
            );
          })}
      </nav>

      {/* Footer Profile Shortcut */}
      {isSidebarOpen && (
        <div className="p-3.5 border-t border-primary-100/60 bg-primary-50/30 shrink-0">
          <NavLink
            to="/profile"
            className="flex items-center justify-between text-left hover:opacity-80 transition-opacity"
            title="Open My Profile"
          >
            <div className="min-w-0">
              <p className="text-xs font-bold text-text-primary truncate">
                {fullName}
              </p>
              <span className="text-[10px] font-bold text-primary-600 uppercase tracking-wider block">
                {user?.roles?.[0] || "User"}
              </span>
            </div>
            <User className="w-4 h-4 text-text-secondary shrink-0" />
          </NavLink>
        </div>
      )}
    </aside>
  );
}
