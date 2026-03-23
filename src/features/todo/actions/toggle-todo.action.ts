"use server";

import { getSession } from "@/server/auth/session";
import { toggleTodoService } from "../services/toggle-todo.service";
import { revalidatePath } from "next/cache";

export async function toggleTodoAction(id: string): Promise<void> {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await toggleTodoService({
    id,
    userId: session.userId,
    organizationId: session.organizationId,
    role: session.role,
  });
  revalidatePath("/todos");
}
