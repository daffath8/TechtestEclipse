import { Page, expect } from '@playwright/test';

export async function login(page: Page, email: string, password: string) {
  await page.goto('https://eklipse.gg/login');

  await page.getByPlaceholder('Email Address').fill(email);
  await page.getByPlaceholder('Password').fill(password);

  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.getByRole('button', { name : 'Skip for now'}).click();

//   await page.waitForLoadState('networkidle');

}
