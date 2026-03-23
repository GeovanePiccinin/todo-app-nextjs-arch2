import { redirect } from "next/navigation";
import { getSession } from "@/server/auth/session";
import { TodoList } from "@/features/todo/components/todo-list";
import { TodoForm } from "@/features/todo/components/todo-form";
import { TodoFilters } from "@/features/todo/components/todo-filters";
import { logoutAction } from "@/features/auth/actions/logout.action";
import { JSX } from "react";

interface SearchParams {
  completed?: string;
  cursor?: string;
  prevCursor?: string;
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}): Promise<JSX.Element> {
  const session = await getSession();
  console.log("Session:", session);
  if (!session) redirect("/login");

  const params = await searchParams;

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between mb-4">
        <span>{session.user.email}</span>

        <form action={logoutAction}>
          <button>Logout</button>
        </form>
      </div>

      <div className="max-w-xl mx-auto">
        <TodoFilters />

        <TodoForm />

        <div className="mt-4">
          <TodoList searchParams={params} />
        </div>
      </div>
    </div>
  );
}
