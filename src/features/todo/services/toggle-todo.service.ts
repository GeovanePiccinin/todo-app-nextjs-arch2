import { toggleTodo } from "../infra/repositories/todo.repository";
import { withGuard } from "@/server/decorators/with-guard";

async function base(input: { id: string; userId: string }): Promise<void> {
  await toggleTodo(input.id);
}

export const toggleTodoService = withGuard(base, {
  action: "TOGGLE",
  entity: "TODO",
  getEntityId: (args) => {
    const input = args[0] as { id: string };
    return input.id;
  },
});
