import { useAuthStore } from "@/stores/auth.store.js";
import { ROLES } from "@/lib/constants.js";

/**
 * Universal client-side authorization hook for Beekan Bakery.
 * Automatically gives SUPER_ADMIN access to all actions while
 * supporting granular permission checks when needed.
 */
export function usePermissions() {
  const user = useAuthStore((state) => state.user);

  const isSuperAdmin = Boolean(
    user?.isSuperAdmin ||
    user?.roles?.includes("SUPER_ADMIN") ||
    user?.roles?.includes(ROLES?.SUPER_ADMIN),
  );

  const can = (permission) => {
    if (!user) return false;
    // Super Admins have unrestricted access
    if (isSuperAdmin) return true;

    // Check granular permission list if defined
    if (Array.isArray(user.permissions)) {
      return user.permissions.includes(permission);
    }

    return false;
  };

  const hasRole = (role) => {
    if (!user) return false;
    if (Array.isArray(role)) {
      return role.some((r) => user.roles?.includes(r));
    }
    return user.roles?.includes(role) ?? false;
  };

  return {
    user,
    can,
    hasRole,
    isSuperAdmin,
  };
}

export default usePermissions;
