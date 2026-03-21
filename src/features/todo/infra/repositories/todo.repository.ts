import { prisma } from "@/server/db/prisma";
import type { Todo } from "../../domain/entities/todo.entity";

interface CreateTodoInput {
  title: string;
  userId: string;
}

export async function createTodo(input: CreateTodoInput): Promise<Todo> {
  return prisma.todo.create({
    data: input,
  });
}

export async function toggleTodo(id: string): Promise<void> {
  const todo = await prisma.todo.findUnique({
    where: { id },
  });

  if (!todo) {
    throw new Error("Todo not found");
  }

  await prisma.todo.update({
    where: { id },
    data: {
      completed: !todo.completed,
    },
  });
}

export async function deleteTodo(id: string): Promise<void> {
  await prisma.todo.delete({
    where: { id },
  });
}

interface ListTodosParams {
  userId: string;
  cursor?: string;
  limit: number;
  completed?: boolean;
}

export async function listTodos(params: ListTodosParams): Promise<{
  todos: Todo[];
  nextCursor: string | null;
}> {
  const { userId, cursor, limit, completed } = params;

  const todos = await prisma.todo.findMany({
    where: {
      userId,
      ...(typeof completed === "boolean" ? { completed } : {}),
    },
    take: limit + 1,
    ...(cursor
      ? {
          cursor: { id: cursor },
          skip: 1,
        }
      : {}),
    orderBy: {
      createdAt: "desc",
    },
  });

  const hasNext = todos.length > limit;

  return {
    todos: hasNext ? todos.slice(0, limit) : todos,
    nextCursor: hasNext ? todos[limit].id : null,
  };
}
