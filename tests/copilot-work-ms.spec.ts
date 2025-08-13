import { test, expect, Page } from '@playwright/test';
import { runPrompt, runGPT5Prompt } from '../helpers/copilot';


test.describe("Copilot - work prompts from", () => {
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto("https://www.m365copilot.com", {
      waitUntil: "domcontentloaded",
    });
  });

  test.afterAll(async () => {
    await page.close();
  });

  test("Check site header title", async () => {
    
    const header = page.getByRole('heading', { name: 'Welcome to Copilot Chat' });
    console.log("Header text:", await header.textContent());
    await expect(header).toHaveText("Welcome to Copilot Chat");
  });

  test('roast', async ({ page }) => {
    const response = await runPrompt(page, 'Summarize my week in the style of a comedy roast​‌');
    console.log("Roast response:", response);
    await expect(response).toContain("You’ve been working so hard, I’m surprised you haven’t turned into a coffee bean yourself!");
  });
});
