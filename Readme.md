# Copilot Consistency Checker
M365 Copilot is ever evolving and improving but do you often miss the changes? The aim of this set of scripts is to run a regular set of prompts and store the results, either as a Notebook or exported into Azure Storage. Then you can look at more historical results for common results.

## Path to awesome
- npm i
- create a copy and populate a .env file with your tenant, username and password
- generate an OTP token using the command below - more details on setting it up from the amazing Elio Struyf at https://www.eliostruyf.com/automating-microsoft-365-login-mfa-playwright-tests/
    - npm run generate:otp -- <your OTP secret>
- npm test or npm run test:ui

## How does it work?
The scripts use Playwright to automate the browser and run the scripts.

## The thank yous

Thanks to Elio Struyf for his awesome work done to do logins for M365 using Playwright. Check out the repo at https://github.com/estruyf/testing-microsoft365-playwright-template

## To do
- Add more prompts
- Add results to Notebook
- Add configuration to allow results to save to Azure