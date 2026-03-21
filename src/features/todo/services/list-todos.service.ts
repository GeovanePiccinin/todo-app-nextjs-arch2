import { listTodos } from "../infra/repositories/todo.repository";

interface Input {
  userId: string;
  cursor?: string;
  limit: number;
  completed?: boolean;
}

export async function listTodosService(input: Input) {
  return listTodos(input);
}
