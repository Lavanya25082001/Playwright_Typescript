import { test, expect } from '../fixtures/testFixtures';
import { LoginPage } from '../pages/LoginPage';
import { expectError, expectLogoutVisible } from '../utils/commonUtils';

const baseUrl = 'https://practicetestautomation.com/practice-test-login/';

test.describe('PracticeTestAutomation - Login tests', () => {
  test('Test case 1: Positive LogIn test', async ({ page, loginData }) => {
    const login = new LoginPage(page);
    await login.goto(baseUrl);
    await login.login(loginData.validUser.username, loginData.validUser.password);

    await expect(page).toHaveURL(/logged-in-successfully/);
    await expect(page.locator('body')).toContainText(/Congratulations|successfully logged in/i);
    await expectLogoutVisible(page);
  });

  test('Test case 2: Negative username test', async ({ page, loginData }) => {
    const login = new LoginPage(page);
    await login.goto(baseUrl);
    await login.login(loginData.wrongUsername.username, loginData.wrongUsername.password);

    await expectError(page, 'Your username is invalid!');
  });

  test('Test case 3: Negative password test', async ({ page, loginData }) => {
    const login = new LoginPage(page);
    await login.goto(baseUrl);
    await login.login(loginData.wrongPassword.username, loginData.wrongPassword.password);

    await expectError(page, 'Your password is invalid!');
  });
});

