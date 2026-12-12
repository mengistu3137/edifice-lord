import { create } from "zustand";

export const useAuthStore = create((set) => ({
    user: {
        id: "USR-001",
        name: "Admin Officer",
        email: "admin@edificelord.com",
        roles: ["SUPER_ADMIN"],
    },
    token: null,
    isAuthenticated: true,
    setUser: (user) => set({ user, isAuthenticated: !!user }),
    setToken: (token) => set({ token }),
    clearAuth: () => set({ user: null, token: null, isAuthenticated: false }),
}));