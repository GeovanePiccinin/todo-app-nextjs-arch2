import { test, expect } from "@playwright/test";

test("user can register and login", async ({ page }) => {
  await page.goto("/register");

  await page.fill('input[placeholder="Email"]', "teste@email.com");
  await page.fill('input[placeholder="Senha"]', "teste123456");

  await page.click("text=Criar conta");

  await expect(page).toHaveURL("/todos");
});
