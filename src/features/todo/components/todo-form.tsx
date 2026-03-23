"use client";

import { useState, useTransition, FormEvent, JSX } from "react";
import { createTodoAction } from "../actions/create-todo.action";
import { addToast } from "@/shared/hooks/use-toast";

interface Props {
  onCreate?: (title: string) => void;
}

export function TodoForm({ onCreate }: Props): JSX.Element {
  const [title, setTitle] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();

    const value = title.trim();
    if (!value) return;

    onCreate?.(value);

    startTransition(async () => {
      try {
        await createTodoAction({ title: value });
        addToast({ id: crypto.randomUUID(), message: "Todo criado" });
      } catch {
        addToast({ id: crypto.randomUUID(), message: "Erro ao criar" });
      }
    });

    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 border px-3 py-2 rounded-lg"
        placeholder="Novo todo"
      />

      <button
        disabled={isPending}
        className="bg-black text-white px-4 rounded-lg disabled:opacity-50"
      >
        {isPending ? "..." : "+"}
      </button>
    </form>
  );
}
