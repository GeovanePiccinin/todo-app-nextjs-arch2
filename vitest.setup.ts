import "@testing-library/jest-dom";

import { PrismaClient } from "@/generated/prisma/client";
import { beforeEach, vi } from "vitest";
import { mockDeep, mockReset } from "vitest-mock-extended";

// Substitua pelo caminho real onde você exporta 'const prisma = new PrismaClient()'
vi.mock("@/server/db/prisma", () => ({
  prisma: mockDeep<PrismaClient>(),
}));

import { prisma } from "@/server/db/prisma";

beforeEach(() => {
  // Reseta o histórico de chamadas e retornos entre cada teste
  mockReset(prisma);
});
