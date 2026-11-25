export const queryKeys = {
  auth: {
    me: ["auth", "me"],
  },
  products: {
    all: ["products"],
    list: (filters = {}) => ["products", "list", filters],
    detail: (id) => ["products", "detail", id],
    effectivePrice: (id, branchId) => ["products", "price", id, branchId],
  },
  categories: {
    all: ["categories"],
  },
  factories: {
    all: ["factories"],
    inventory: (factoryId) => ["factories", factoryId, "inventory"],
  },
  branches: {
    all: ["branches"],
    detail: (id) => ["branches", "detail", id],
  },
  production: {
    all: ["production"],
    list: (filters = {}) => ["production", "list", filters],
    detail: (id) => ["production", "detail", id],
  },
  distributions: {
    all: ["distributions"],
    list: (filters = {}) => ["distributions", "list", filters],
    detail: (id) => ["distributions", "detail", id],
  },
  receiving: {
    pending: (branchId) => ["receiving", "pending", branchId],
    receipt: (distId) => ["receiving", "receipt", distId],
  },
  branchInventory: {
    onHand: (branchId) => ["branch-inventory", branchId],
    adjustments: (branchId, filters = {}) => [
      "branch-inventory",
      branchId,
      "adjustments",
      filters,
    ],
  },
  dailyClosing: {
    worksheet: (branchId, date) => [
      "daily-closing",
      "worksheet",
      branchId,
      date,
    ],
    list: (branchId, filters = {}) => [
      "daily-closing",
      "list",
      branchId,
      filters,
    ],
    detail: (id) => ["daily-closing", "detail", id],
  },
  reports: {
    executiveSummary: (params = {}) => ["reports", "executive-summary", params],
    branchPerformance: (params = {}) => [
      "reports",
      "branch-performance",
      params,
    ],
    productSales: (params = {}) => ["reports", "product-sales", params],
    networkInventory: ["reports", "network-inventory"],
  },
};
