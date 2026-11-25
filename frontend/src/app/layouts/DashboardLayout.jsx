import React from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./components/Sidebar.jsx";
import { Header } from "./components/Header.jsx";
import { MobileNav } from "./components/MobileNav.jsx";
import { MobileDrawer } from "./components/MobileDrawer.jsx";

export function DashboardLayout() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-background flex antialiased">
      {/* 1. Desktop Sidebar: Permanently fixed on the left (h-full) */}
      <Sidebar />

      {/* 2. Main Right Column: Full height, zero outer scroll */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* 2a. Header: Fixed permanently at the top (shrink-0, cannot scroll) */}
        <Header />

        {/* 2b. Scrollable Viewport: ONLY this area scrolls */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-5 lg:p-8 max-w-7xl w-full mx-auto pb-24 lg:pb-8">
          <Outlet />
        </main>
      </div>

      {/* 3. Mobile Slide-Over Drawer & Bottom Dock */}
      <MobileDrawer />
      <MobileNav />
    </div>
  );
}
