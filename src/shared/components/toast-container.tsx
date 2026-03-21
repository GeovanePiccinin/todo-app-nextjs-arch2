"use client";

import { JSX } from "react";
import { useToastStore, removeToast } from "../hooks/use-toast";

export function ToastContainer(): JSX.Element {
  const toasts = useToastStore();

  return (
    <div className="fixed top-4 right-4 flex flex-col gap-2 z-50">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="bg-black text-white px-4 py-2 rounded shadow flex items-center gap-2"
        >
          <span>{toast.message}</span>

          <button onClick={() => removeToast(toast.id)}>✕</button>
        </div>
      ))}
    </div>
  );
}
