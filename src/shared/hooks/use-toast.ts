"use client";

import { useSyncExternalStore } from "react";

export interface Toast {
  id: string;
  message: string;
}

type Listener = () => void;

let toasts: Toast[] = [];
const listeners = new Set<Listener>();

function emit(): void {
  listeners.forEach((l) => l());
}

export function addToast(message: string): void {
  const toast: Toast = {
    id: crypto.randomUUID(),
    message,
  };

  toasts = [...toasts, toast];
  emit();

  setTimeout(() => {
    removeToast(toast.id);
  }, 3000);
}

export function removeToast(id: string): void {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

export function useToastStore(): Toast[] {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => toasts,
  );
}
