import { create } from "zustand";

export const useUiStore = create((set) => ({
    isSidebarOpen: true,
    isMobileNavOpen: false,
    currency: "ETB",
    toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    setSidebarOpen: (open) => set({ isSidebarOpen: open }),
    setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),
    toggleMobileNav: () => set((state) => ({ isMobileNavOpen: !state.isMobileNavOpen })),
}));