import { listTodos } from "../infra/repositories/todo.repository";

interface Input {
  organizationId: string;
  cursor?: string;
  limit: number;
  completed?: boolean;
}

export async function listTodosService(input: Input) {
  return listTodos(input);
}
