import { deleteTodo } from "../infra/repositories/todo.repository";
import { withGuard } from "@/server/decorators/with-guard";
import { authorize } from "@/server/rbac/rbac.service";

interface Input {
  id: string;
  userId: string;
  organizationId: string;
  role: "USER" | "ADMIN";
}

async function base(input: Input): Promise<void> {
  authorize(input.role, "todo:delete");

  await deleteTodo({
    id: input.id,
    organizationId: input.organizationId,
  });
}

export const deleteTodoService = withGuard(base, {
  action: "DELETE",
  entity: "TODO",
  getEntityId: (args) => {
    const input = args[0] as Input;
    return input.id;
  },
});
