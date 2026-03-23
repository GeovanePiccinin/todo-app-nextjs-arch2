import { prisma } from "@/server/db/prisma";
import type { Todo } from "../../domain/entities/todo.entity";

interface CreateTodoInput {
  title: string;
  userId: string;
  organizationId: string;
}

export async function createTodo(input: CreateTodoInput): Promise<Todo> {
  return prisma.todo.create({
    data: {
      title: input.title,
      userId: input.userId,
      organizationId: input.organizationId,
    },
  });
}

export async function toggleTodo(input: {
  id: string;
  organizationId: string;
}): Promise<void> {
  const todo = await prisma.todo.findFirst({
    where: {
      id: input.id,
      organizationId: input.organizationId,
    },
  });

  if (!todo) {
    throw new Error("Todo not found");
  }

  await prisma.todo.update({
    where: { id: input.id },
    data: {
      completed: !todo.completed,
    },
  });
}

export async function deleteTodo(input: {
  id: string;
  organizationId: string;
}): Promise<void> {
  await prisma.todo.deleteMany({
    where: {
      id: input.id,
      organizationId: input.organizationId,
    },
  });
}

interface ListTodosParams {
  organizationId: string;
  cursor?: string;
  limit: number;
  completed?: boolean;
}

export async function listTodos(params: ListTodosParams): Promise<{
  todos: Todo[];
  nextCursor: string | null;
}> {
  const { organizationId, cursor, limit, completed } = params;

  const todos = await prisma.todo.findMany({
    where: {
      organizationId,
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
