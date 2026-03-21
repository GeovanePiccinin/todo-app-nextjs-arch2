type Entry = {
  count: number;
  timestamp: number;
};

const store = new Map<string, Entry>();

const WINDOW = 60_000; // 1 min
const LIMIT = 20;

export function rateLimit(key: string): void {
  const now = Date.now();

  const entry = store.get(key);

  if (!entry) {
    store.set(key, { count: 1, timestamp: now });
    return;
  }

  if (now - entry.timestamp > WINDOW) {
    store.set(key, { count: 1, timestamp: now });
    return;
  }

  if (entry.count >= LIMIT) {
    throw new Error("Too many requests");
  }

  entry.count++;
}
