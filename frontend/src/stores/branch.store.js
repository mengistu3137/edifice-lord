import { create } from "zustand";
import { STORAGE_KEYS } from "../lib/constants.js";

export const useBranchStore = create((set) => ({
  activeBranchId: localStorage.getItem(STORAGE_KEYS.ACTIVE_BRANCH_ID) || null,

  setActiveBranchId: (branchId) => {
    if (branchId) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_BRANCH_ID, branchId);
    } else {
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_BRANCH_ID);
    }
    set({ activeBranchId: branchId });
  },
}));
