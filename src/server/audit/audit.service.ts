import { prisma } from "@/server/db/prisma";

interface AuditInput {
  action: string;
  entity: string;
  entityId: string;
  userId?: string;
}

export async function createAuditLog(input: AuditInput): Promise<void> {
  await prisma.auditLog.create({
    data: input,
  });
}
