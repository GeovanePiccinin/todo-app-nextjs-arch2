"use server";

import { z } from "zod";
import { getSession } from "@/server/auth/session";
import { createTodoService } from "../services/create-todo.service";
import { revalidatePath } from "next/cache";
import * as Sentry from "@sentry/nextjs";

const schema = z.object({
  title: z.string().min(1),
});

export async function createTodoAction(input: unknown): Promise<void> {
  const parsed = schema.safeParse(input);

  if (!parsed.success) throw new Error("Invalid input");

  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  //throw new Error("Intentional error for testing Sentry integration");

  try {
    await createTodoService({
      title: parsed.data.title,
      userId: session.userId,
      organizationId: session.organizationId,
      role: session.role,
    });
    revalidatePath("/todos");
  } catch (error: unknown) {
    Sentry.captureException(error);
    throw error;
  }
}
