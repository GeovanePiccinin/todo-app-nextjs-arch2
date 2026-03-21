import * as Sentry from "@sentry/nextjs";

export function setUserContext(userId: string): void {
  Sentry.setUser({
    id: userId,
  });
}
