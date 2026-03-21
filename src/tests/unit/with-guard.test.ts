import { describe, it, expect, vi } from "vitest";
import { withGuard } from "@/server/decorators/with-guard";
import * as audit from "@/server/audit/audit.service";
import * as rate from "@/server/rate-limit/rate-limit.service";

describe("withGuard", () => {
  it("should call rateLimit and audit", async () => {
    const rateSpy = vi.spyOn(rate, "rateLimit").mockImplementation(() => {});
    const auditSpy = vi.spyOn(audit, "createAuditLog").mockResolvedValue();

    const fn = vi.fn().mockResolvedValue("ok");

    const wrapped = withGuard(fn, {
      action: "TEST",
      entity: "X",
    });

    await wrapped({ userId: "u1" });

    expect(rateSpy).toHaveBeenCalled();
    expect(auditSpy).toHaveBeenCalled();
  });
});
