export const ROLES = Object.freeze({
  SUPER_ADMIN: "SUPER_ADMIN",
  PROPERTY_MANAGER: "PROPERTY_MANAGER",
  LEASING_OFFICER: "LEASING_OFFICER",
  TREASURY_OFFICER: "TREASURY_OFFICER",
  FACILITY_ENGINEER: "FACILITY_ENGINEER",
});

export const UNIT_STATUS = Object.freeze({
  AVAILABLE: "Available / Move-In Ready",
  OCCUPIED_PAID: "Occupied - Paid",
  OCCUPIED_ARREARS: "Occupied - Overdue / Arrears",
  FIT_OUT: "Fit-Out Phase / Tenant Finishing",
  MAINTENANCE: "Under Maintenance / Inspection",
});

export const STORAGE_KEYS = Object.freeze({
  REFRESH_TOKEN: "edifice_lord_refresh_token",
  AUTH_USER: "edifice_lord_auth_user",
});