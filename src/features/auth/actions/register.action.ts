"use server";

import { z } from "zod";
import { registerService } from "../services/register.service";
import { createSessionCookie } from "@/server/auth/session";

const schema = z.object({
  email: z.email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().optional(),
});

type RegisterInput = z.infer<typeof schema>;

export async function registerAction(input: unknown): Promise<void> {
  const parsed = schema.safeParse(input);

  if (!parsed.success) {
    throw new Error("Invalid input");
  }

  const result = await registerService(parsed.data as RegisterInput);

  await createSessionCookie(result.userId);
}
