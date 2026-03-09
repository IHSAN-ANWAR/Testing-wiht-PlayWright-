const { test, expect } = require('@playwright/test');

test.describe('Registration Form Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display registration form', async ({ page }) => {
    await expect(page.locator('h2')).toHaveText('Register');
    await expect(page.locator('#fullname')).toBeVisible();
    await expect(page.locator('#username')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#confirmpassword')).toBeVisible();
    await expect(page.locator('.btn')).toBeVisible();
  });

  test('should show error for invalid full name', async ({ page }) => {
    await page.fill('#fullname', 'john');
    await page.fill('#username', 'validuser123');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'Password123!');
    await page.fill('#confirmpassword', 'Password123!');
    await page.click('.btn');
    
    await expect(page.locator('#fullnameerror')).toHaveText('Enter a valid username!');
  });

  test('should show error for invalid username', async ({ page }) => {
    await page.fill('#fullname', 'John Doe');
    await page.fill('#username', 'ab');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'Password123!');
    await page.fill('#confirmpassword', 'Password123!');
    await page.click('.btn');
    
    await expect(page.locator('#usernameerror')).toHaveText('Enter a valid username');
  });

  test('should show error for invalid email', async ({ page }) => {
    await page.fill('#fullname', 'John Doe');
    await page.fill('#username', 'validuser123');
    await page.fill('#email', 'invalidemail');
    await page.fill('#password', 'Password123!');
    await page.fill('#confirmpassword', 'Password123!');
    await page.click('.btn');
    
    await expect(page.locator('#emailerror')).toHaveText(' Enter a valid email and email must be have @ sign');
  });

  test('should show error for weak password', async ({ page }) => {
    await page.fill('#fullname', 'John Doe');
    await page.fill('#username', 'validuser123');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'weak');
    await page.fill('#confirmpassword', 'weak');
    await page.click('.btn');
    
    await expect(page.locator('#passworderror')).toHaveText('Enter the strong password minimum 8 character');
  });

  test('should show error when passwords do not match', async ({ page }) => {
    await page.fill('#fullname', 'John Doe');
    await page.fill('#username', 'validuser123');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'Password123!');
    await page.fill('#confirmpassword', 'DifferentPass123!');
    await page.click('.btn');
    
    await expect(page.locator('#confirmpassworderror')).toHaveText(' Password is not match');
  });

  test('should successfully register with valid data', async ({ page }) => {
    page.on('dialog', async dialog => {
      expect(dialog.message()).toBe('Registeration Successfully');
      await dialog.accept();
    });

    await page.fill('#fullname', 'John Doe');
    await page.fill('#username', 'validuser123');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'Password123!');
    await page.fill('#confirmpassword', 'Password123!');
    await page.click('.btn');
  });

  test('should validate all fields are empty initially', async ({ page }) => {
    const fullname = await page.locator('#fullname').inputValue();
    const username = await page.locator('#username').inputValue();
    const email = await page.locator('#email').inputValue();
    const password = await page.locator('#password').inputValue();
    const confirmPassword = await page.locator('#confirmpassword').inputValue();
    
    expect(fullname).toBe('');
    expect(username).toBe('');
    expect(email).toBe('');
    expect(password).toBe('');
    expect(confirmPassword).toBe('');
  });

  test('should show multiple errors for multiple invalid fields', async ({ page }) => {
    await page.fill('#fullname', 'john');
    await page.fill('#username', 'ab');
    await page.fill('#email', 'invalidemail');
    await page.fill('#password', 'weak');
    await page.fill('#confirmpassword', 'different');
    await page.click('.btn');
    
    await expect(page.locator('#fullnameerror')).toBeVisible();
    await expect(page.locator('#usernameerror')).toBeVisible();
    await expect(page.locator('#emailerror')).toBeVisible();
    await expect(page.locator('#passworderror')).toBeVisible();
    await expect(page.locator('#confirmpassworderror')).toBeVisible();
  });
});
