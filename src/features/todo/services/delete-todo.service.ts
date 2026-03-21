import { deleteTodo } from "../infra/repositories/todo.repository";
import { withGuard } from "@/server/decorators/with-guard";

async function base(input: { id: string; userId: string }): Promise<void> {
  await deleteTodo(input.id);
}

export const deleteTodoService = withGuard(base, {
  action: "DELETE",
  entity: "TODO",
  getEntityId: (args) => {
    const input = args[0] as { id: string };
    return input.id;
  },
});
