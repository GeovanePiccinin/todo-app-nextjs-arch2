"use server";

import { destroySession } from "@/server/auth/session";

export async function logoutAction(): Promise<void> {
  await destroySession();
}
