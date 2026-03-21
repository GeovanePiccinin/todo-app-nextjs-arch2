import { cookies } from "next/headers";
import { randomUUID } from "crypto";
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

export async function getSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;

  if (!token) return null;

  const session = await findSessionByToken(token);

  if (!session) return null;

  if (session.expiresAt < new Date()) {
    return null;
  }
  if (session) {
    setUserContext(session.userId);
  }

  return session;
}

export async function destroySession(): Promise<void> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;

  if (!token) return;

  (await cookies()).delete(SESSION_COOKIE);
}
