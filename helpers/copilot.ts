import { Page } from "@playwright/test";

export const runPrompt = async (
  page: Page,
  prompt: string
): Promise<string> => {
  
  await page.goto("https://www.m365copilot.com", {
    waitUntil: "domcontentloaded",
  });

  await page.waitForTimeout(500);  
  
  await page.getByRole('paragraph').click();
  await page.getByRole('combobox', { name: 'Chat Input' }).fill(prompt);
  await page.getByRole('button', { name: 'Send' }).click();
  await page.getByRole('combobox', { name: 'Chat Input' }).click();
  
  await page.waitForSelector('[data-testid="markdown-reply"] div');
  return await page.getByTestId('markdown-reply').locator('div').textContent() || "";
  
};

export const runGPT5Prompt = async (
  page: Page,
  prompt: string
): Promise<string> => {
  
  await page.goto("https://www.m365copilot.com", {
    waitUntil: "domcontentloaded",
  });

  await page.waitForTimeout(500);  
  await page.getByRole('button', { name: 'Try GPT-' }).click();
  await page.getByRole('paragraph').click();
  await page.getByRole('combobox', { name: 'Chat Input' }).fill(prompt);
  await page.getByRole('button', { name: 'Send' }).click();
  await page.getByRole('combobox', { name: 'Chat Input' }).click();
  await page.waitForSelector('[data-testid="markdown-reply"] div');
  return await page.getByTestId('markdown-reply').locator('div').textContent() || "";
};