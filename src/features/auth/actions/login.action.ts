"use server";

import { z } from "zod";
import { loginService } from "../services/login.service";
import { createSessionCookie } from "@/server/auth/session";

const schema = z.object({
  email: z.email(),
  password: z.string(),
});

export interface LoginActionInput {
  email: string;
  password: string;
}

export interface LoginActionResult {
  success: boolean;
  error?: string;
}

export async function loginAction(
  input: LoginActionInput,
): Promise<LoginActionResult> {
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    throw new Error("Invalid input");
  }

  const result = await loginService(input);

  if (!result.success || !result.userId) {
    return {
      success: false,
      error: "Credenciais inválidas",
    };
  }

  await createSessionCookie(result.userId);

  return { success: true };
}
