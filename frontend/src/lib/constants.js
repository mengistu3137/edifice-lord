export const ROLES = Object.freeze({
  SUPER_ADMIN: "SUPER_ADMIN",
  FACTORY_MANAGER: "FACTORY_MANAGER",
  BRANCH_MANAGER: "BRANCH_MANAGER",
  BRANCH_SUPERVISOR: "BRANCH_SUPERVISOR",
});

export const PRODUCTION_STATUS = Object.freeze({
  DRAFT: "DRAFT",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED",
});

export const DISTRIBUTION_STATUS = Object.freeze({
  DRAFT: "DRAFT",
  DISPATCHED: "DISPATCHED",
  RECEIVED: "RECEIVED",
  PARTIALLY_ACCEPTED: "PARTIALLY_ACCEPTED",
  REJECTED: "REJECTED",
  CANCELLED: "CANCELLED",
});

export const CLOSING_STATUS = Object.freeze({
  DRAFT: "DRAFT",
  SUBMITTED: "SUBMITTED",
  FINALIZED: "FINALIZED",
  REOPENED: "REOPENED",
});

export const ADJUSTMENT_REASONS = Object.freeze({
  DAMAGE_ON_SITE: "Damage on Site",
  EXPIRATION: "Expired Batch",
  STOCKTAKE_DISCREPANCY: "Stocktake Discrepancy",
  FOUND_STOCK: "Found Unrecorded Stock",
  RETURN_TO_SUPPLIER: "Return to Supplier",
  INITIAL_BALANCE: "Initial Operating Balance",
  OTHER: "Other Reason",
});

export const STORAGE_KEYS = Object.freeze({
  REFRESH_TOKEN: "Beekan Bakery_refresh_token",
  ACTIVE_BRANCH_ID: "Beekan Bakery_active_branch_id",
});
