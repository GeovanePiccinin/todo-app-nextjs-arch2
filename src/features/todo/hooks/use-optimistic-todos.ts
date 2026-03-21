"use client";

import { useOptimistic } from "react";

export interface OptimisticTodo {
  id: string;
  title: string;
  completed: boolean;
}

type Action =
  | { type: "create"; todo: OptimisticTodo }
  | { type: "toggle"; id: string }
  | { type: "delete"; id: string };

export function useOptimisticTodos(initial: OptimisticTodo[]) {
  const [state, dispatch] = useOptimistic<OptimisticTodo[], Action>(
    initial,
    (current, action) => {
      switch (action.type) {
        case "create":
          return [action.todo, ...current];

        case "toggle":
          return current.map((t) =>
            t.id === action.id ? { ...t, completed: !t.completed } : t,
          );

        case "delete":
          return current.filter((t) => t.id !== action.id);

        default:
          return current;
      }
    },
  );

  return { state, dispatch };
}
