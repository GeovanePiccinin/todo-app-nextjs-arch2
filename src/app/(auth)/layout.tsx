import { JSX, ReactNode } from "react";
import { getSession } from "@/server/auth/session";
import { redirect } from "next/navigation";

interface Props {
  children: ReactNode;
}

export default async function AuthLayout({
  children,
}: Props): Promise<JSX.Element> {
  const session = await getSession();

  if (session) {
    redirect("/todos");
  }

  return <>{children}</>;
}
