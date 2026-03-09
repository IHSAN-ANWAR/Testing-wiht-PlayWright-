# Playwright Setup Guide - From Scratch

A complete step-by-step guide to install and set up Playwright for automated testing from scratch.

## Prerequisites

Before starting, ensure you have:
- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- A code editor (VS Code recommended)
- Basic knowledge of JavaScript

Check your Node.js version:
```bash
node --version
npm --version
```

## Step 1: Initialize Your Project

If you don't have a `package.json` file yet:

```bash
npm init -y
```

This creates a basic `package.json` file in your project.

## Step 2: Install Playwright

### Option A: Install Playwright as Dev Dependency

```bash
npm install --save-dev @playwright/test
```

### Option B: Use Playwright Init (Recommended for New Projects)

```bash
npm init playwright@latest
```

This interactive setup will:
- Install Playwright Test
- Add example tests
- Create `playwright.config.js`
- Set up GitHub Actions workflow (optional)

**During setup, you'll be asked:**
- Where to put tests? → `tests` (or your preference)
- Add GitHub Actions workflow? → `No` (unless you need CI/CD)
- Install Playwright browsers? → `Yes`

## Step 3: Install Playwright Browsers

If you didn't install browsers during init:

```bash
npx playwright install
```

This downloads:
- Chromium (Chrome/Edge)
- Firefox
- WebKit (Safari)

**Install specific browser only:**
```bash
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

## Step 4: Install Additional Dependencies

For running a local server during tests:

```bash
npm install --save-dev http-server
```

## Step 5: Update package.json Scripts

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "start": "http-server -p 8080",
    "test": "playwright test",
    "test:ui": "playwright test --ui",
    "test:headed": "playwright test --headed",
    "test:debug": "playwright test --debug",
    "test:report": "playwright show-report"
  }
}
```

## Step 6: Create Playwright Configuration

Create `playwright.config.js` in your project root:

```javascript
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // Test directory
  testDir: './tests',
  
  // Run tests in parallel
  fullyParallel: true,
  
  // Fail the build on CI if you accidentally left test.only
  forbidOnly: !!process.env.CI,
  
  // Retry on CI only
  retries: process.env.CI ? 2 : 0,
  
  // Opt out of parallel tests on CI
  workers: process.env.CI ? 1 : undefined,
  
  // Reporter to use
  reporter: 'html',
  
  // Shared settings for all projects
  use: {
    // Base URL for page.goto('/')
    baseURL: 'http://localhost:8080',
    
    // Collect trace on first retry
    trace: 'on-first-retry',
    
    // Take screenshot on failure
    screenshot: 'only-on-failure',
    
    // Record video on failure
    video: 'retain-on-failure',
  },

  // Configure projects for major browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Uncomment to test on other browsers
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  // Run local dev server before starting tests
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:8080',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
```

## Step 7: Create Your First Test

Create a `tests` folder and add `example.spec.js`:

```javascript
const { test, expect } = require('@playwright/test');

test('basic test', async ({ page }) => {
  // Navigate to your page
  await page.goto('/');
  
  // Check page title
  await expect(page).toHaveTitle(/Register/);
  
  // Check if an element is visible
  await expect(page.locator('h2')).toBeVisible();
});
```

## Step 8: Create Test for Registration Form

Create `tests/registration.spec.js`:

```javascript
const { test, expect } = require('@playwright/test');

test.describe('Registration Form Tests', () => {
  
  // Run before each test
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display registration form', async ({ page }) => {
    await expect(page.locator('h2')).toHaveText('Register');
    await expect(page.locator('#fullname')).toBeVisible();
    await expect(page.locator('#username')).toBeVisible();
  });

  test('should validate email field', async ({ page }) => {
    await page.fill('#email', 'invalidemail');
    await page.click('.btn');
    await expect(page.locator('#emailerror')).toBeVisible();
  });
});
```

## Step 9: Run Your Tests

### Run all tests (headless):
```bash
npm test
```

### Run tests with browser visible:
```bash
npm run test:headed
```

### Run tests in UI mode (interactive):
```bash
npm run test:ui
```

### Run specific test file:
```bash
npx playwright test tests/registration.spec.js
```

### Run tests in debug mode:
```bash
npm run test:debug
```

### Run tests on specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Step 10: View Test Reports

After running tests, view the HTML report:

```bash
npm run test:report
```

Or:
```bash
npx playwright show-report
```

## Understanding Playwright Test Structure

### Basic Test Syntax

```javascript
const { test, expect } = require('@playwright/test');

test('test name', async ({ page }) => {
  // Your test code here
});
```

### Test Hooks

```javascript
test.describe('Group of tests', () => {
  
  // Runs once before all tests
  test.beforeAll(async ({ browser }) => {
    // Setup code
  });

  // Runs before each test
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // Runs after each test
  test.afterEach(async ({ page }) => {
    // Cleanup code
  });

  // Runs once after all tests
  test.afterAll(async ({ browser }) => {
    // Teardown code
  });

  test('test 1', async ({ page }) => {
    // Test code
  });

  test('test 2', async ({ page }) => {
    // Test code
  });
});
```

## Common Playwright Actions

### Navigation
```javascript
await page.goto('https://example.com');
await page.goBack();
await page.goForward();
await page.reload();
```

### Interacting with Elements
```javascript
// Click
await page.click('#button');
await page.locator('#button').click();

// Fill input
await page.fill('#input', 'text');
await page.locator('#input').fill('text');

// Type (with delay)
await page.type('#input', 'text', { delay: 100 });

// Select dropdown
await page.selectOption('#dropdown', 'value');

// Check/Uncheck
await page.check('#checkbox');
await page.uncheck('#checkbox');

// Hover
await page.hover('#element');
```

### Assertions
```javascript
// Text content
await expect(page.locator('#element')).toHaveText('Expected text');
await expect(page.locator('#element')).toContainText('partial text');

// Visibility
await expect(page.locator('#element')).toBeVisible();
await expect(page.locator('#element')).toBeHidden();

// Enabled/Disabled
await expect(page.locator('#button')).toBeEnabled();
await expect(page.locator('#button')).toBeDisabled();

// Count
await expect(page.locator('.item')).toHaveCount(5);

// URL
await expect(page).toHaveURL('https://example.com');

// Title
await expect(page).toHaveTitle('Page Title');

// Attribute
await expect(page.locator('#element')).toHaveAttribute('class', 'active');

// Value
await expect(page.locator('#input')).toHaveValue('text');
```

### Waiting
```javascript
// Wait for element
await page.waitForSelector('#element');

// Wait for navigation
await page.waitForNavigation();

// Wait for timeout
await page.waitForTimeout(1000); // Not recommended

// Wait for load state
await page.waitForLoadState('networkidle');
```

### Handling Dialogs (Alerts, Confirms, Prompts)
```javascript
page.on('dialog', async dialog => {
  console.log(dialog.message());
  await dialog.accept();
  // or
  await dialog.dismiss();
});
```

## Playwright Selectors

### CSS Selectors
```javascript
await page.locator('#id').click();
await page.locator('.class').click();
await page.locator('button').click();
await page.locator('[data-test="submit"]').click();
```

### Text Selectors
```javascript
await page.locator('text=Login').click();
await page.locator('text="Exact text"').click();
```

### XPath Selectors
```javascript
await page.locator('xpath=//button[@id="submit"]').click();
```

### Chaining Selectors
```javascript
await page.locator('.container >> button').click();
await page.locator('#form').locator('button').click();
```

## Best Practices

1. **Use data-testid attributes** for stable selectors:
```html
<button data-testid="submit-btn">Submit</button>
```
```javascript
await page.locator('[data-testid="submit-btn"]').click();
```

2. **Use auto-waiting**: Playwright automatically waits for elements
```javascript
// No need for explicit waits
await page.click('#button'); // Waits automatically
```

3. **Use page object model** for complex applications:
```javascript
class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('#submit');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
```

4. **Group related tests** with `test.describe()`

5. **Use meaningful test names** that describe what is being tested

6. **Keep tests independent** - each test should work on its own

## Debugging Tests

### Visual Debugging with UI Mode
```bash
npm run test:ui
```

### Debug Mode (Step Through)
```bash
npm run test:debug
```

### Add Breakpoints in Code
```javascript
test('debug test', async ({ page }) => {
  await page.goto('/');
  await page.pause(); // Pauses execution
  await page.click('#button');
});
```

### View Traces
```bash
npx playwright show-trace trace.zip
```

## Troubleshooting

### Issue: Port Already in Use
**Solution**: Change port in `playwright.config.js` and `package.json`

### Issue: Browsers Not Installed
**Solution**: Run `npx playwright install`

### Issue: Tests Timing Out
**Solution**: Increase timeout in config:
```javascript
use: {
  actionTimeout: 10000,
  navigationTimeout: 30000,
}
```

### Issue: Element Not Found
**Solution**: 
- Check selector is correct
- Ensure element is visible
- Wait for element to appear
- Check if element is in iframe

### Issue: Tests Flaky
**Solution**:
- Use auto-waiting instead of manual waits
- Use `waitForLoadState('networkidle')`
- Increase retries in config

## VS Code Extension

Install the Playwright Test for VS Code extension:
1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "Playwright Test for VSCode"
4. Install it

**Features:**
- Run tests from editor
- Debug tests with breakpoints
- View test results inline
- Record tests with codegen

## Playwright Codegen (Test Generator)

Generate tests automatically by recording your actions:

```bash
npx playwright codegen http://localhost:8080
```

This opens a browser where you can:
1. Interact with your application
2. Playwright records your actions
3. Copy generated test code

## Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Playwright Discord Community](https://discord.com/invite/playwright)

## Quick Reference Commands

```bash
# Install Playwright
npm install --save-dev @playwright/test

# Install browsers
npx playwright install

# Run tests
npm test

# Run with UI
npm run test:ui

# Run headed
npm run test:headed

# Debug tests
npm run test:debug

# Show report
npm run test:report

# Generate tests
npx playwright codegen

# Update snapshots
npx playwright test --update-snapshots

# Run specific test
npx playwright test tests/example.spec.js

# Run tests matching pattern
npx playwright test -g "login"
```

---

**You're now ready to write automated tests with Playwright! 🎭**
