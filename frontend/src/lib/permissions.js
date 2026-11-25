import { ROLES } from "./constants.js";

export function isSuperAdmin(user) {
  return Boolean(user?.roles?.includes(ROLES.SUPER_ADMIN));
}

export function isFactoryManager(user) {
  return Boolean(user?.roles?.includes(ROLES.FACTORY_MANAGER));
}

export function isBranchStaff(user) {
  if (!user?.roles) return false;
  return (
    user.roles.includes(ROLES.BRANCH_MANAGER) ||
    user.roles.includes(ROLES.BRANCH_SUPERVISOR)
  );
}

export function hasRole(user, allowedRoles = []) {
  if (!user || !user.roles) return false;
  if (isSuperAdmin(user)) return true;
  return allowedRoles.some((role) => user.roles.includes(role));
}

export function hasPermission(user, subject, action) {
  if (!user || !user.permissions) return false;
  if (isSuperAdmin(user)) return true;
  const targetKey = `${subject}:${action}`;
  return user.permissions.includes(targetKey);
}

export function canAccessBranch(user, branchId) {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  return Boolean(user.branchIds?.includes(branchId));
}
