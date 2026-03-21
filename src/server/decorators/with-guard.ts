import { createAuditLog } from "../audit/audit.service";
import { rateLimit } from "../rate-limit/rate-limit.service";
import { getFeatureFlag } from "../../shared/config/feature-flags.server";

interface Context {
  userId?: string;
}

interface Options {
  action: string;
  entity: string;
  getEntityId?: (args: unknown[]) => string;
}

export function withGuard<T extends unknown[], R>(
  fn: (...args: T) => Promise<R>,
  options: Options,
) {
  return async (...args: T): Promise<R> => {
    const context = args[0] as Context;

    const key = context?.userId ?? "anonymous";

    // rate limit
    if (getFeatureFlag("enableRateLimit")) {
      rateLimit(key);
    }

    const result = await fn(...args);

    // audit
    if (getFeatureFlag("enableAuditLog") && context?.userId) {
      await createAuditLog({
        action: options.action,
        entity: options.entity,
        entityId: options.getEntityId ? options.getEntityId(args) : "unknown",
        userId: context.userId,
      });
    }

    return result;
  };
}
