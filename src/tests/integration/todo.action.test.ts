import { describe, it, expect, vi } from "vitest";
import { createTodoAction } from "@/features/todo/actions/create-todo.action";
import { prisma } from "@/server/db/prisma";
import { getSession } from "@/server/auth/session";

vi.unmock("@/server/db/prisma");

vi.mock("@/server/auth/session", () => ({
  getSession: vi.fn(),
}));

vi.mock("next/headers", () => ({
  cookies: vi.fn(() => ({
    get: vi.fn(() => ({ value: "mock-session-id" })),
  })),
}));

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

describe("todo actions", () => {
  it("should create todo in db", async () => {
    // 2. Cria o usuário real no banco de teste
    const user = await prisma.user.create({
      data: {
        email: `test-${Date.now()}@email.com`, // Email dinâmico evita erro de duplicata
        password: "teste123456",
      },
    });

    console.log("user", user);

    // 3. O mock deve retornar o ID do usuário criado acima
    vi.mocked(getSession).mockResolvedValue({
      userId: user.id,
      user: user,
      id: "",
      createdAt: new Date(),
      token: "",
      expiresAt: new Date(),
    });

    // 4. Executa a action
    await createTodoAction({
      title: "check integration test",
    });

    // 5. Verifica se o todo foi criado vinculado ao usuário correto
    const todo = await prisma.todo.findFirst({
      where: { title: "check integration test" },
    });

    expect(todo).toBeDefined();
    expect(todo?.userId).toBe(user.id);
    await prisma.todo.delete({ where: { id: todo!.id } });
  });
});
