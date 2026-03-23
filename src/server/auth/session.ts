import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { prisma } from "@/server/db/prisma";
import { setUserContext } from "@/server/observability/set-user";
import {
  createSession,
  findSessionByToken,
} from "@/features/auth/infra/repositories/session.repository";

const SESSION_COOKIE = "session";

export async function createSessionCookie(userId: string): Promise<void> {
  const token = randomUUID();

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  await createSession({
    userId,
    token,
    expiresAt,
  });

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

/**
 * Tipos explícitos
 */
export type Role = "USER" | "ADMIN";

export interface SessionUser {
  id: string;
  email: string;
}

export interface Session {
  userId: string;
  organizationId: string;
  role: Role;
  user: SessionUser;
}

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  console.log("Token from cookie:", token);
  if (!token) return null;

  const session = await findSessionByToken(token);

  console.log("Session from DB:", session);

  if (!session) return null;

  if (session.expiresAt < new Date()) {
    return null;
  }
  console.log("Session is valid:", session.expiresAt < new Date());

  /**
   * Busca membership (multi-tenant)
   */
  const membership = await prisma.membership.findFirst({
    where: {
      userId: session.userId,
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  console.log("Membership:", membership);

  if (!membership) return null;

  /**
   * Busca usuário (necessário para UI)
   */
  const user = await prisma.user.findUnique({
    where: {
      id: session.userId,
    },
    select: {
      id: true,
      email: true,
    },
  });

  console.log("User:", user);

  if (!user) return null;

  /**
   * Observabilidade (Sentry)
   */
  setUserContext(session.userId);

  return {
    userId: session.userId,
    organizationId: membership.organizationId,
    role: membership.role,
    user: {
      id: user.id,
      email: user.email,
    },
  };
}

export async function destroySession(): Promise<void> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;

  if (!token) return;

  (await cookies()).delete(SESSION_COOKIE);
}
