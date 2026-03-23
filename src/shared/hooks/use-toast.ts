import { useSyncExternalStore } from "react";

export interface Toast {
  id: string;
  message: string;
  duration?: number; // ms (opcional)
}

type Listener = () => void;

const listeners = new Set<Listener>();

let store: Toast[] = [];

/**
 * Controla timeouts ativos (evita vazamento e duplicação)
 */
const timeouts = new Map<string, ReturnType<typeof setTimeout>>();

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

function getSnapshot(): Toast[] {
  return store;
}

const serverSnapshot: Toast[] = [];

function getServerSnapshot(): Toast[] {
  return serverSnapshot;
}

export function useToastStore(): Toast[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function removeToast(id: string): void {
  store = store.filter((t) => t.id !== id);

  /**
   * limpa timeout associado
   */
  const timeout = timeouts.get(id);
  if (timeout) {
    clearTimeout(timeout);
    timeouts.delete(id);
  }

  emit();
}

export function addToast(toast: Toast): void {
  const duration = toast.duration ?? 3000;

  store = [...store, toast];
  emit();

  /**
   * auto-dismiss
   */
  const timeout = setTimeout(() => {
    removeToast(toast.id);
  }, duration);

  timeouts.set(toast.id, timeout);
}
