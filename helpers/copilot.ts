import { Page, TestAnnotation, test as base } from "@playwright/test";

export const runPrompt = async (
  page: Page,
  prompt: string
): Promise<string> => {
  
  await page.goto("https://www.m365copilot.com", {
    waitUntil: "domcontentloaded",
  });

  
await page.waitForTimeout(3500);  

await base.step('Wait for Copilot div', async () => {
    // await page.waitForSelector('div[aria-label="M365 Copilot"]');
    await base.expect(page.locator('div[aria-label="M365 Copilot"]')).toBeVisible();
    console.log('Found M365 Copilot div');
  });

  await base.step('Wait for chat', async () => {
    const chatButton = page.locator('button[id="chat"]');
    //await chatButton.waitFor({ state: 'visible' });
    await chatButton.click(); // if you want to interact with it

    console.log('Found Chat and clicked it');
  });


  //await page.getByRole('button', { name: 'Chat' }).click();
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
  await page.getByRole('button', { name: 'Chat' }).click();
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

  await base.step('Run prompt', async () => {
  
  let response = "";
  if (useGPT5) {
    response = await runGPT5Prompt(page, prompt);
  } else {
    response = await runPrompt(page, prompt);
  }
  });
  await base.step('Add prompt to notebook', async () => {
  
  await addPromptToNotebook(prompt, notebookName, page);
  });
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
  console.log('Selecting menu item for prompt:', promptName);
  await page.reload();
  await page.waitForTimeout(5000);

  const conversationButton = await page.locator('button[aria-label="Conversations"]').first();

  console.log('Conversation button:', conversationButton);
  const conversationButtonExpanded = await conversationButton.getAttribute('aria-expanded');
  
  if (conversationButtonExpanded === 'false') {
    await conversationButton.click();
  }

  const latestConversationButton = conversationButton.locator('../div').nth(1).locator('div').locator('button').first();
  console.log('Latest conversation button:', await latestConversationButton.textContent());
  const latestConversationMoreButton = conversationButton.locator('../div').nth(1).locator('div').locator('button').nth(1);
  console.log('Latest conversation button:', await latestConversationMoreButton.textContent());
  
  await latestConversationButton.click();
  await latestConversationButton.hover();
  await latestConversationButton.dispatchEvent('mouseover');
  await page.waitForTimeout(300);
  await latestConversationMoreButton.dispatchEvent('mouseover');
  await page.waitForTimeout(300);
  await latestConversationMoreButton.click();

  // Add to notebook not showing correctly
  await page.getByText('Add to notebook').click();
  await page.getByRole('menuitem', { name: notebookName }).first().click();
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

