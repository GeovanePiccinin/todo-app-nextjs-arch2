import { test, expect } from "@playwright/test";

test("user can create todo", async ({ page }) => {
  await page.goto("/login");

  await page.fill('input[type="email"]', "e2e@test.com");
  await page.fill('input[type="password"]', "123456");

  await page.click("text=Entrar");

  await page.fill('input[placeholder="Novo todo"]', "Meu todo");
  await page.click("text=+");

  await expect(page.locator("text=Meu todo")).toBeVisible();
});
