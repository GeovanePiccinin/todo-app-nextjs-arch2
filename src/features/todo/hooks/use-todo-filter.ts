"use client";

import { useSearchParams, useRouter } from "next/navigation";

export type Filter = "all" | "done" | "pending";

export function useTodoFilter() {
  const params = useSearchParams();
  const router = useRouter();

  const raw = params.get("completed");

  const filter: Filter =
    raw === "true" ? "done" : raw === "false" ? "pending" : "all";

  function setFilter(value: Filter): void {
    const query = new URLSearchParams(params.toString());

    if (value === "all") {
      query.delete("completed");
    } else if (value === "done") {
      query.set("completed", "true");
    } else {
      query.set("completed", "false");
    }

    // reset cursor ao trocar filtro
    query.delete("cursor");

    router.push(`?${query.toString()}`);
  }

  return { filter, setFilter };
}
