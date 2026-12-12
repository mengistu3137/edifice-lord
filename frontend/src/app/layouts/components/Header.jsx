import React from "react";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "../../../stores/auth.store.js";

import { useAuth } from "../../../features/auth/hooks/useAuth.js";
import Logo from "../../../components/common/Logo.jsx";
import { Button } from "../../../components/ui/Button.jsx";
import { Menu, User, LogOut } from "lucide-react";
import { useUiStore } from "../../../stores/ui.stores.js";

export function Header() {
  const { user } = useAuthStore();
  const { logout } = useAuth();
  const { toggleSidebar, toggleMobileNav } = useUiStore();

  const fullName =
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
    user?.name ||
    user?.email ||
    "User";
  const roleName = user?.roles?.[0] || "Staff";

  return (
    <header className="sticky top-0 z-30 h-16 bg-surface/95 backdrop-blur-xs border-b border-primary-100/60 shadow-xs flex items-center justify-between px-3 sm:px-5 lg:px-6">
      {/* Left Navigation & Brand Controls */}
      <div className="flex items-center gap-3">
        {/* Desktop Sidebar Toggle */}
        <button
          type="button"
          onClick={toggleSidebar}
          className="hidden lg:flex p-2 text-text-secondary hover:text-text-primary hover:bg-primary-50 rounded-xl transition-colors"
          title="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile Nav Hamburger */}
        <button
          type="button"
          onClick={toggleMobileNav}
          className="lg:hidden p-2 text-text-secondary hover:text-text-primary hover:bg-primary-50 rounded-xl transition-colors"
          title="Open Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile Header Logo */}
        <div className="lg:hidden flex items-center">
          <Logo size="sm" showName={true} />
        </div>
      </div>

      {/* Right User Account & Action Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* User Identity Display */}
        <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl bg-primary-50/50 border border-primary-100/60">
          <div className="w-7 h-7 rounded-lg bg-primary-600 text-white flex items-center justify-center font-extrabold text-xs shrink-0 shadow-soft">
            {user?.firstName?.[0] || "U"}
          </div>

          <div className="hidden sm:block text-left min-w-0 max-w-[160px] md:max-w-[200px]">
            <p className="text-xs font-bold text-text-primary truncate leading-tight">
              {fullName}
            </p>
            <p className="text-[10px] font-semibold text-primary-700 uppercase tracking-wider leading-none mt-0.5 truncate">
              {roleName}
            </p>
          </div>
        </div>

        {/* Direct Link to My Profile */}
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              isActive
                ? "bg-primary-600 text-white shadow-soft"
                : "text-text-secondary hover:text-text-primary hover:bg-primary-50 border border-primary-100/60"
            }`
          }
          title="My Profile & Security"
        >
          <User className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden md:inline">Profile</span>
        </NavLink>

        {/* Logout Button */}
        <Button
          variant="ghost"
          size="sm"
          icon={LogOut}
          onClick={logout}
          className="text-red-600 hover:bg-red-50 hover:text-red-700"
          title="Sign Out"
        >
          <span className="hidden md:inline">Sign Out</span>
        </Button>
      </div>
    </header>
  );
}
