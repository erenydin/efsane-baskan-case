# Legendary Club Owner - Landing Page

This repository contains the landing page for the international launch of the mobile football management game, **Legendary Club Owner (Efsane Başkan)**.

## Features
* **Responsive Design:** Built with pure HTML, CSS, and Vanilla JS for a fast and lightweight experience.
* **Interactive Element:** A "What kind of manager are you?" quiz that calculates a specific manager profile based on user choices and displays a customized result.
* **AI Integration:** Includes an AI-generated hero image combined with real game screenshots.

## Bonus: Browser Automation with Playwright
This project includes an automated test script using Playwright to verify the end-to-end functionality of the interactive quiz.

### What it tests:
The script automatically navigates to the landing page, scrolls to the quiz section, selects specific answers across three questions to trigger a hybrid result ("The Culture Architect"), and verifies that the correct result is rendered on the screen.

### How to run the test:
1. Open your terminal in the project directory.
2. Run `npm install` to install dependencies.
3. Serve the `index.html` file locally (e.g., using VS Code Live Server on port 5500). Update the local URL in `tests/quiz.spec.js` if necessary.
4. Run `npx playwright test` to execute the automated script.