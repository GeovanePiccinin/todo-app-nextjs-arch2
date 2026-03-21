export const featureFlags = {
  enableAuditLog: true,
  enableRateLimit: true,
  enableToast: true,
  enableOptimisticUI: true,
  enablePagination: true,
} as const;

export type FeatureFlag = keyof typeof featureFlags;
