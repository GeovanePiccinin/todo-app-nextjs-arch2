"use client";

import { JSX, useTransition } from "react";
import { toggleTodoAction } from "../actions/toggle-todo.action";
import { deleteTodoAction } from "../actions/delete-todo.action";
import { useOptimisticTodos } from "../hooks/use-optimistic-todos";
import { TodoItem } from "./todo-item";
import { addToast } from "@/shared/hooks/use-toast";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

interface Props {
  todos: Todo[];
}

export function TodoListClient({ todos }: Props): JSX.Element {
  const { state, dispatch } = useOptimisticTodos(todos);
  const [isPending, startTransition] = useTransition();

  if (!state.length) {
    return (
      <div className="animate-pulse space-y-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-10 bg-gray-200 rounded" />
        ))}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-2">
      {state.map((todo) => (
        <TodoItem
          key={todo.id}
          id={todo.id}
          title={todo.title}
          completed={todo.completed}
          onToggle={() => {
            dispatch({ type: "toggle", id: todo.id });

            startTransition(async () => {
              try {
                await toggleTodoAction(todo.id);
                addToast({ id: crypto.randomUUID(), message: "Atualizado" });
              } catch {
                addToast({ id: crypto.randomUUID(), message: "Erro" });
              }
            });
          }}
          onDelete={() => {
            dispatch({ type: "delete", id: todo.id });

            startTransition(async () => {
              try {
                await deleteTodoAction(todo.id);
                addToast({ id: crypto.randomUUID(), message: "Removido" });
              } catch {
                addToast({ id: crypto.randomUUID(), message: "Erro" });
              }
            });
          }}
        />
      ))}

      {isPending && <p className="text-xs text-gray-400">sincronizando...</p>}
    </div>
  );
}
