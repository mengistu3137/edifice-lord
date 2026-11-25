import { create } from "zustand";

export const useUiStore = create((set) => ({
  isSidebarOpen: true,
  isMobileNavOpen: false,

  toggleSidebar: () =>
    set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),

  toggleMobileNav: () =>
    set((state) => ({ isMobileNavOpen: !state.isMobileNavOpen })),
  setMobileNavOpen: (isOpen) => set({ isMobileNavOpen: isOpen }),
}));
