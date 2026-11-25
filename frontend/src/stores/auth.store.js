import { create } from "zustand";
import { STORAGE_KEYS } from "../lib/constants.js";

export const useAuthStore = create((set, get) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isHydrating: true,

  setSession: ({ user, accessToken, refreshToken }) => {
    if (refreshToken) {
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    }
    set({
      user,
      accessToken,
      isAuthenticated: Boolean(user && accessToken),
      isHydrating: false,
    });
  },

  setAccessToken: (accessToken) => {
    set({ accessToken, isAuthenticated: Boolean(accessToken && get().user) });
  },

  setUser: (user) => {
    set({ user, isAuthenticated: Boolean(user && get().accessToken) });
  },

  setHydrating: (isHydrating) => {
    set({ isHydrating });
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_BRANCH_ID);
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isHydrating: false,
    });
  },
}));
