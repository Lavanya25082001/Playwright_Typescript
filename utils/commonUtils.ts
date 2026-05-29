import { Page, expect } from '@playwright/test';

export const selectors = {
  error: '#error',
  logoutLink: '//a[text()="Log out"]',
};

export function getError(page: Page) {
  return page.locator(selectors.error);
}

export async function expectError(page: Page, expected: string) {
  const err = getError(page);
  await expect(err).toBeVisible();
  await expect(err).toContainText(expected);
}

export function getLogoutLocator(page: Page) {
  return page.locator(selectors.logoutLink);
}

export async function expectLogoutVisible(page: Page) {
  await expect(getLogoutLocator(page)).toBeVisible();
}
