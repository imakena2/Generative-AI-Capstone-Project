# Prompt-Powered Kickstart: Building a Beginner’s Toolkit for Playwright

## Objective
This project shows how I used AI to learn Playwright for software testing. I tested the Ariedez Systems website (https://www.ariedezsystems.com/) and created a beginner-friendly toolkit to help others start using Playwright for website testing.

### Chosen Technology
Playwright

### Why I Chose It
I chose Playwright because it is easy for beginners to start with and it helps automate website testing.

### End Goal
The goal of this project is to build simple test cases for the Ariedez Systems website and document the setup, prompts used, issues found, and lessons learned.
## 2. System Requirements

Before starting, make sure you have the following:

- **Operating System:** Windows, Mac, or Linux
- **Code Editor:** Visual Studio Code
- **Node.js:** Version 16 or higher
- **npm:** Comes with Node.js
- **Internet browser:** Chrome, Edge, Firefox, or Safari
- **Testing tool:** Playwright

## 3. Installation & Setup Instructions

Follow these steps to set up Playwright for testing:

### Step 1: Create a project folder
Create a new folder on your computer. For example:

`ariedez-playwright-ai-toolkit`

### Step 2: Open the folder in VS Code
Launch Visual Studio Code and open the project folder.

### Step 3: Initialize Node.js
Open the terminal in VS Code and run:

```bash
npm init -y

## 4. Quick Summary of the Technology

### What is Playwright?
Playwright is an automated testing tool used to test websites and web applications. It helps developers and testers check whether a website opens correctly, shows the right content, and works as expected.

### Where is it used?
Playwright is used in software testing, especially for:
- Website UI testing
- End-to-end testing
- Cross-browser testing
- Automated regression testing

### Why is it useful?
It saves time by running tests automatically instead of checking everything manually. It also helps find problems early.

### One real-world example
A company can use Playwright to test whether its website pages, forms, buttons, and contact details are working correctly before users visit the site.

### In this project
In this project, I used Playwright to test the Ariedez Systems website. The tests checked whether important pages like the homepage, about page, and contact page loaded correctly and displayed expected content.
### Test Result
I successfully ran Playwright tests on the Ariedez Systems website, and all 9 tests passed.
## 5. Minimal Working Example

### What this example does
This example checks whether the Ariedez Systems homepage opens successfully and whether the page title contains expected words related to Ariedez Systems.

### Test Code Example

```javascript
const { test, expect } = require('@playwright/test');

test('Ariedez homepage loads', async ({ page }) => {
  // Open the Ariedez Systems homepage
  await page.goto('https://www.ariedezsystems.com/');

  // Check whether the page title contains expected words
  await expect(page).toHaveTitle(/Ariedez|Systems|Technology/i);
});