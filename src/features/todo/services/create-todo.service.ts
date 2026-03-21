import { createTodo } from "../infra/repositories/todo.repository";
import { withGuard } from "@/server/decorators/with-guard";

interface Input {
  title: string;
  userId: string;
}

async function base(input: Input): Promise<void> {
  await createTodo(input);
}

export const createTodoService = withGuard(base, {
  action: "CREATE",
  entity: "TODO",
  getEntityId: () => "new",
});
