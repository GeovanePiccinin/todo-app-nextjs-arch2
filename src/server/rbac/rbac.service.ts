type Action = "todo:create" | "todo:delete" | "todo:toggle" | "todo:view";

type Role = "USER" | "ADMIN";

const permissions: Record<Role, Action[]> = {
  USER: ["todo:create", "todo:toggle", "todo:view"],
  ADMIN: ["todo:create", "todo:toggle", "todo:view", "todo:delete"],
};

export function authorize(role: Role, action: Action): void {
  const allowed = permissions[role];

  if (!allowed.includes(action)) {
    throw new Error("Forbidden");
  }
}
