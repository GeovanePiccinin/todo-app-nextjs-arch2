import { createTodo } from "../infra/repositories/todo.repository";
import { withGuard } from "@/server/decorators/with-guard";
import { authorize } from "@/server/rbac/rbac.service";

interface Input {
  title: string;
  userId: string;
  organizationId: string;
  role: "USER" | "ADMIN";
}

async function base(input: Input): Promise<void> {
  authorize(input.role, "todo:create");

  await createTodo({
    title: input.title,
    userId: input.userId,
    organizationId: input.organizationId,
  });
}

export const createTodoService = withGuard(base, {
  action: "CREATE",
  entity: "TODO",
  getEntityId: () => "new",
});
