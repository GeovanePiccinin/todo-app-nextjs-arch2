"use server";

import { getSession } from "@/server/auth/session";
import { deleteTodoService } from "../services/delete-todo.service";
import { revalidatePath } from "next/cache";

export async function deleteTodoAction(id: string): Promise<void> {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  await deleteTodoService({
    id,
    userId: session.userId,
    organizationId: session.organizationId,
    role: session.role,
  });
  revalidatePath("/todos");
}
