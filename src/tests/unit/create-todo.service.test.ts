import { describe, it, expect, vi } from "vitest";
import * as repo from "@/features/todo/infra/repositories/todo.repository";
import { createTodoService } from "@/features/todo/services/create-todo.service";

describe("createTodoService", () => {
  it("should create a todo", async () => {
    const spy = vi.spyOn(repo, "createTodo").mockResolvedValue({
      id: "1",
      title: "test",
      completed: false,
      userId: "u1",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await createTodoService({
      title: "test",
      userId: "u1",
    });

    expect(spy).toHaveBeenCalled();
  });
});
