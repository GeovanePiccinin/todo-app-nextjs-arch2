import { prisma } from "@/server/db/prisma";

interface CreateSessionInput {
  userId: string;
  token: string;
  expiresAt: Date;
}

export async function createSession(input: CreateSessionInput) {
  return prisma.session.create({
    data: input,
  });
}

export async function findSessionByToken(token: string) {
  return prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });
}

export async function deleteSession(token: string) {
  return prisma.session.delete({
    where: { token },
  });
}
