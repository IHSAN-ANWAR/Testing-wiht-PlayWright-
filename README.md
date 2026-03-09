# Registration Form with Validation & Cypress Testing

A complete registration form project with client-side validation and automated Cypress E2E tests. Perfect for  form validation and testing.

## Features

- Full name validation (must start with capital letter)
- Username validation (3-20 characters, alphanumeric with _ and -)
- Email validation
- Strong password validation (min 8 chars, uppercase, lowercase, number, special char)
- Password confirmation matching
- Automated E2E tests with Cypress

## Prerequisites

Before starting, make sure you have:
- **Node.js** installed (version 14 or higher)
  - Check: `node --version`
  - Download from: https://nodejs.org/

## Step-by-Step Installation Guide

### Step 1: Download/Clone the Project

Download this project folder to your computer.

### Step 2: Open Terminal/Command Prompt

Navigate to the project folder:

```bash
cd path/to/your/project/folder
```

### Step 3: Install Dependencies

This will install Cypress and http-server:

```bash
npm install
```

**Note:** First installation may take 2-5 minutes as Cypress downloads browser binaries.

### Step 4: Verify Installation

Check if Cypress is installed:

```bash
npx cypress --version
```

You should see something like: `Cypress package version: 15.11.0`

## How to Run the Project

### Option 1: Run Application + Tests (Recommended for Learning)

**Step 1:** Start the web server (keep this terminal open)

```bash
npm start
```

You should see:
```
Available on:
  http://127.0.0.1:8080
```

**Step 2:** Open a NEW terminal/command prompt in the same folder

**Step 3:** Run Cypress tests

```bash
npm test
```

This runs all tests in headless mode and shows results in terminal.

### Option 2: Interactive Cypress Testing (Best for Practice)

**Step 1:** Start the web server (keep this terminal open)

```bash
npm start
```

**Step 2:** Open a NEW terminal and run:

```bash
npm run cypress:open
```

**Step 3:** In the Cypress window:
1. Click "E2E Testing"
2. Choose a browser (Chrome recommended)
3. Click "Start E2E Testing"
4. Click on `registration.cy.js`
5. Watch tests run in real-time!

### Option 3: Just View the Application (No Testing)

```bash
npm start
```

Then open your browser and go to: http://localhost:8080

## Understanding the Tests

The project includes 7 automated tests:

1. ✓ Form displays correctly
2. ✓ Invalid full name shows error
3. ✓ Invalid username shows error
4. ✓ Invalid email shows error
5. ✓ Weak password shows error
6. ✓ Password mismatch shows error
7. ✓ Valid data submits successfully

## Project Structure

```
├── index.html                      # Main HTML file
├── script.js                       # Form validation logic
├── style.css                       # Styling
├── bg .jpg                         # Background image
├── package.json                    # Project dependencies
├── cypress.config.js               # Cypress configuration
├── cypress/
│   ├── e2e/
│   │   └── registration.cy.js     # Test file
│   └── support/
│       ├── commands.js             # Custom commands
│       └── e2e.js                  # Support file
└── README.md                       # This file
```

## Common Issues & Solutions

### Issue 1: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Issue 2: "Port 8080 is already in use"
**Solution:** 
- Stop the previous server (Ctrl+C in terminal)
- Or change port in package.json: `"start": "http-server -p 8081"`

### Issue 3: Tests fail with "visit failed"
**Solution:** Make sure the server is running on http://localhost:8080 before running tests

### Issue 4: Cypress won't open
**Solution:** 
```bash
npx cypress verify
npx cypress open
```

## Practice Exercises for Students

1. **Modify Validation Rules:**
   - Change password minimum length to 10 characters
   - Update the test to match new validation

2. **Add New Test:**
   - Write a test for empty form submission
   - Test that all error messages appear

3. **Add New Field:**
   - Add a "Phone Number" field with validation
   - Write Cypress tests for it

4. **Improve Error Messages:**
   - Make error messages more user-friendly
   - Update tests to check new messages

## Available Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm start` | Start local web server |
| `npm test` | Run Cypress tests (headless) |
| `npm run cypress:open` | Open Cypress interactive mode |
| `npm run cypress:run` | Run tests in headless mode |

## Learning Resources

- **Cypress Documentation:** https://docs.cypress.io/
- **Form Validation:** https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation
- **Regex Testing:** https://regex101.com/

## Tips for Students

1. Always start the server BEFORE running tests
2. Use `npm run cypress:open` to see tests run visually
3. Check the browser console for JavaScript errors
4. Read test failures carefully - they tell you what went wrong
5. Modify one thing at a time and test immediately

## Need Help?

If you encounter issues:
1. Make sure Node.js is installed: `node --version`
2. Delete `node_modules` folder and run `npm install` again
3. Check that port 8080 is not being used by another application
4. Restart your terminal/command prompt

---

**Happy Testing! 🚀**

