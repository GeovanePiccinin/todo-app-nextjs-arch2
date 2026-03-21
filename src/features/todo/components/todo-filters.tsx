"use client";

import { JSX } from "react";
import { useTodoFilter } from "../hooks/use-todo-filter";

export function TodoFilters(): JSX.Element {
  const { filter, setFilter } = useTodoFilter();

  function base(active: boolean): string {
    return `
      px-3 py-1 rounded transition
      ${active ? "bg-black text-white" : "bg-gray-200 hover:bg-gray-300"}
    `;
  }

  return (
    <div className="flex gap-2 mb-4">
      <button
        className={base(filter === "all")}
        onClick={() => setFilter("all")}
      >
        Todos
      </button>

      <button
        className={base(filter === "done")}
        onClick={() => setFilter("done")}
      >
        Concluídos
      </button>

      <button
        className={base(filter === "pending")}
        onClick={() => setFilter("pending")}
      >
        Pendentes
      </button>
    </div>
  );
}
