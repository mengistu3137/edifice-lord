import React, { useEffect, useMemo } from "react";
import { useAuthStore } from "../../../stores/auth.store.js";
import { useBranchStore } from "../../../stores/branch.store.js";
import { useBranches } from "../../../features/branches/hooks/useBranches.js";
import { Store, ChevronDown } from "lucide-react";

export function BranchContextBar() {
  const { user } = useAuthStore();
  const { activeBranchId, setActiveBranchId } = useBranchStore();
  const { branches: allBranches, isLoading: isLoadingAllBranches } =
    useBranches();

  const isSuperAdmin = Boolean(user?.roles?.includes("SUPER_ADMIN"));

  // 1. Determine available branches based on authenticated persona:
  // - Super Admin can switch between all branches across the organization
  // - Branch Managers / Supervisors see their assigned branch profile
  const availableBranches = useMemo(() => {
    if (isSuperAdmin) {
      return allBranches || [];
    }
    if (user?.branches && user.branches.length > 0) {
      return user.branches;
    }
    return [];
  }, [isSuperAdmin, allBranches, user?.branches]);

  // 2. Automatically select the first available branch if none is active or current is invalid
  useEffect(() => {
    if (availableBranches.length > 0) {
      const isValidActive = availableBranches.some(
        (b) => b.id === activeBranchId,
      );
      if (!activeBranchId || !isValidActive) {
        setActiveBranchId(availableBranches[0].id);
      }
    }
  }, [availableBranches, activeBranchId, setActiveBranchId]);

  // Do not render bar if no branches are registered and not loading
  if (availableBranches.length === 0 && !isLoadingAllBranches) {
    return null;
  }

  // 3. For a manager with a single assigned branch (not Super Admin), show clean static indicator
  if (!isSuperAdmin && availableBranches.length === 1) {
    const branch = availableBranches[0];
    return (
      <div className="bg-primary-50/60 border-b border-primary-100/60 px-4 lg:px-6 py-2 flex items-center justify-between text-xs text-text-secondary">
        <div className="flex items-center gap-2">
          <Store className="w-3.5 h-3.5 text-primary-600 shrink-0" />
          <span>Operating Branch:</span>
          <span className="font-bold text-text-primary">
            {branch.name} ({branch.code})
          </span>
        </div>
        <span className="text-[10px] font-semibold text-text-secondary bg-surface px-2 py-0.5 rounded border border-primary-100/60">
          Assigned Store
        </span>
      </div>
    );
  }

  // 4. Interactive Dropdown Selector for Super Admin or multi-branch staff
  return (
    <div className="bg-primary-50/60 border-b border-primary-100/60 px-4 lg:px-6 py-2 flex items-center justify-between text-xs text-text-secondary">
      <div className="flex items-center gap-2">
        <Store className="w-3.5 h-3.5 text-primary-600 shrink-0" />
        <span className="font-semibold text-text-primary">
          Branch Operating Context:
        </span>
        {isSuperAdmin && (
          <span className="hidden sm:inline-block text-[10px] font-bold text-primary-700 bg-primary-100/70 px-2 py-0.5 rounded-full border border-primary-200">
            Admin Switcher
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {isLoadingAllBranches && availableBranches.length === 0 ? (
          <span className="text-xs text-text-secondary animate-pulse">
            Loading branches...
          </span>
        ) : (
          <div className="relative flex items-center">
            <select
              value={activeBranchId || ""}
              onChange={(e) => setActiveBranchId(e.target.value)}
              className="bg-surface border border-primary-200 text-text-primary text-xs font-bold rounded-lg pl-3 pr-8 py-1.5 outline-none focus:ring-2 focus:ring-primary-500/20 cursor-pointer shadow-soft appearance-none"
            >
              {availableBranches.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name} ({branch.code})
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-text-secondary absolute right-2.5 pointer-events-none" />
          </div>
        )}
      </div>
    </div>
  );
}
