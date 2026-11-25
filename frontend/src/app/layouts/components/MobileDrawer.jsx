import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "../../../stores/auth.store.js";
import { useUiStore } from "../../../stores/ui.store.js";
import { useAuth } from "../../../features/auth/hooks/useAuth.js";
import Logo from "../../../components/common/Logo.jsx";
import {
  X,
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
  LogOut,
  Banknote,
  UserCheck,
  History,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "../../../components/ui/Button.jsx";

export function MobileDrawer() {
  const { user } = useAuthStore();
  const { logout } = useAuth();
  const { isMobileNavOpen, setMobileNavOpen } = useUiStore();

  useEffect(() => {
    if (isMobileNavOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileNavOpen]);

  if (!isMobileNavOpen) return null;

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

    // Super Admin Configurations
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

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-text-primary/50 backdrop-blur-xs transition-opacity"
        onClick={() => setMobileNavOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="relative w-4/5 max-w-xs bg-surface h-full shadow-soft-xl flex flex-col z-10 animate-menu-in border-r border-primary-100/60">
        <div className="p-4 border-b border-primary-100/60 flex items-center justify-between">
          <Logo size="sm" showName={true} />
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-primary-50 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-hidden">
          {navItems
            .filter((item) => item.show)
            .map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileNavOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      isActive
                        ? "bg-primary-600 text-white shadow-soft"
                        : "text-text-secondary hover:text-text-primary hover:bg-primary-50/60"
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
        </nav>

        {/* Sign Out Action */}
        <div className="p-3 border-t border-primary-100/60">
          <Button
            variant="ghost"
            size="sm"
            icon={LogOut}
            onClick={() => {
              setMobileNavOpen(false);
              logout();
            }}
            className="w-full justify-start text-red-600 hover:bg-red-50"
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
