"use client";

import { useState, useTransition, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "../actions/login.action";

interface FormState {
  email: string;
  password: string;
}

export function LoginForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [form, setForm] = useState<FormState>({
    email: "",
    password: "",
  });

  const [error, setError] = useState<string | null>(null);

  function handleChange<K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ): void {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      try {
        await loginAction(form);
        router.push("/todos");
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Unexpected error");
        }
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        type="email"
        placeholder="Email"
        className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent"
        value={form.email}
        onChange={(e) => handleChange("email", e.target.value)}
      />

      <input
        type="password"
        placeholder="Senha"
        className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent"
        value={form.password}
        onChange={(e) => handleChange("password", e.target.value)}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="bg-black text-white py-2 rounded-lg hover:opacity-90 disabled:opacity-50"
      >
        {isPending ? "Entrando..." : "Entrar"}
      </button>

      <a
        href="/register"
        className="text-sm text-center text-blue-500 hover:underline"
      >
        Criar conta
      </a>
    </form>
  );
}
