import { Page, test as base } from "@playwright/test";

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

export const runPromptAndAddToNotebook = async (
  page: Page,
  prompt: string,
  useGPT5: boolean,
  {notebookName}
): Promise<void> => {

  let response = "";
  if (useGPT5) {
    response = await runGPT5Prompt(page, prompt);
  } else {
    response = await runPrompt(page, prompt);
  }
  await addPromptToNotebook(prompt, notebookName, page);
};  

type NotebookFixtures = {
  notebookName: string;
};

export const test = base.extend<NotebookFixtures>({
  notebookName: async ({}, use) => {
    const value = `TestNotebook_${new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5)}`;
    await use(value); // Makes it available in tests
  },
});


export const createNotebook = async (
  {notebookName},
  page: Page
 ): Promise<void> => {

  await page.getByRole('button', { name: 'Notebooks' }).click();
  await page.locator('iframe[title="Notebooks"]').contentFrame().getByLabel('New notebook').click();
  await page.locator('iframe[title="Notebooks"]').contentFrame().getByTestId('RenameInputTestId').fill(notebookName);
  await page.locator('iframe[title="Notebooks"]').contentFrame().getByRole('button', { name: 'Create' }).click();
};

export const addPromptToNotebook = async (
  promptName: string,
  {notebookName},
  page: Page
 ): Promise<void> => {

  // How do I select the menu item?
  await page.locator('#ohp-menur9k').click();
  await page.getByText('Add to notebook').click();
  await page.getByRole('menuitem', { name: notebookName }).click();
};

export const setupCopilot = async (
  {notebookName},
  page: Page
 ): Promise<void> => {

  await page.goto("https://www.m365copilot.com", {
    waitUntil: "domcontentloaded",
  });

  await createNotebook({ notebookName }, page);
};

