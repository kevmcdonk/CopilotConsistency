import { defineConfig, devices } from '@playwright/test';
import { AuthFile } from "./constants/AuthFile";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

if (!process.env.CI) {
  require("dotenv").config({ path: ".env" });
}

const USE_MFA = process.env.M365_OTP_SECRET ? true : false;


/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  timeout: 120000, // sets test timeout to 60 seconds
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    
    /* Action timeout - time to wait for actions like click, fill, etc. (default: 30s) */
    actionTimeout: 60 * 1000, // 60 seconds
    
    /* Navigation timeout - time to wait for page navigation (default: 30s) */
    navigationTimeout: 60 * 1000, // 60 seconds
  },

  /* Configure projects for major browsers */
  projects: [
    {
       name: 'Microsoft Edge',
       use: { ...devices['Desktop Edge'], 
        channel: 'msedge',
        viewport: {
          width: 2560,
          height: 1440,
        },
        storageState: AuthFile,
      },
      dependencies: ["setup"],
    },
    
    {
      name: "setup",
      testMatch: USE_MFA ? /mfa.setup.ts/ : /login.setup.ts/,
    }

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
    // {
    //  name: 'chromium',
    //  use: { ...devices['Desktop Chrome'] },
    // },

    
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
