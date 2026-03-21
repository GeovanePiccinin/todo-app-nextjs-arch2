"use server";

import { z } from "zod";
import { loginService } from "../services/login.service";
import { createSessionCookie } from "@/server/auth/session";

const schema = z.object({
  email: z.email(),
  password: z.string(),
});

export async function loginAction(input: unknown): Promise<void> {
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    throw new Error("Invalid input");
  }

  const result = await loginService(parsed.data);

  await createSessionCookie(result.userId);
}
