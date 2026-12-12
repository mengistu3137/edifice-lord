import { create } from "zustand";

export const useBranchStore = create((set) => ({
    activeBranch: { id: "BR-01", name: "Bole Central Tower" },
    branches: [
        { id: "BR-01", name: "Bole Central Tower" },
        { id: "BR-02", name: "East Promenade Annex" },
    ],
    setActiveBranch: (branch) => set({ activeBranch: branch }),
}));