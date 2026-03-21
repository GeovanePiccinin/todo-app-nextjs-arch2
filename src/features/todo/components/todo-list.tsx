import { listTodosService } from "../services/list-todos.service";
import { getSession } from "@/server/auth/session";
import { TodoListClient } from "./todo-list-client";

interface Props {
  searchParams: {
    cursor?: string;
    completed?: string;
  };
}

export async function TodoList({ searchParams }: Props) {
  const session = await getSession();
  if (!session) return null;

  const completed =
    searchParams.completed === "true"
      ? true
      : searchParams.completed === "false"
        ? false
        : undefined;

  const data = await listTodosService({
    userId: session.userId,
    cursor: searchParams.cursor,
    limit: 10,
    completed,
  });

  // 👇 construir base query
  const baseQuery = new URLSearchParams();

  if (searchParams.completed) {
    baseQuery.set("completed", searchParams.completed);
  }

  return (
    <>
      <TodoListClient todos={data.todos} />

      <div className="flex justify-between mt-4">
        {/* PREVIOUS (simulado via histórico de cursor) */}
        {searchParams.cursor && (
          <a href={`?${baseQuery.toString()}`} className="text-blue-500">
            ← Voltar
          </a>
        )}

        {/* NEXT */}
        {data.nextCursor && (
          <a
            href={`?cursor=${data.nextCursor}&${baseQuery.toString()}`}
            className="text-blue-500 ml-auto"
          >
            Próxima →
          </a>
        )}
      </div>
    </>
  );
}
