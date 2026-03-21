"use client";

import { JSX } from "react";

interface Props {
  id: string;
  title: string;
  completed: boolean;
  onToggle?: () => void;
  onDelete?: () => void;
}

export function TodoItem({
  title,
  completed,
  onToggle,
  onDelete,
}: Props): JSX.Element {
  return (
    <div className="flex items-center justify-between border p-3 rounded-lg">
      <button onClick={onToggle}>{completed ? "✅" : "⬜"}</button>

      <span className={completed ? "line-through" : ""}>{title}</span>

      <button onClick={onDelete}>🗑</button>
    </div>
  );
}
