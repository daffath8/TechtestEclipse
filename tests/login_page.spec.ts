import { test, expect } from '@playwright/test';
import { login } from '../state/login.ts';

test('User successfully view login page', async ({ page }) => {

    await page.goto('https://eklipse.gg');

    await page.getByRole('link', { name: 'Sign In' }).click();

    await page.waitForSelector('input[placeholder="Email Address"]', { timeout: 15000 });

    await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();
    await expect(page.getByPlaceholder('Email Address')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
    expect(page.url()).toContain('https://app.eklipse.gg/login');
});


test('User successfully do login', async ({ page }) => {
  const email = 'testerTechnical@yopmail.com';
  const pass = 'testing123';

  await login(page, email, pass);

  await page.getByRole('listitem')
  .filter({ hasText: 'ProfiletestertesterTechnical@' })
  .getByRole('link').click();

  await page.waitForTimeout(3000);

  expect(page.
     getByRole('menu').getByText('testerTechnical@yopmail.com')).toBeVisible();

});


test('User failed to login with not registered email', async ({ page }) => {

  const email = 'notTrue@yopmail.com';
  const pass = 'testing123';

  await page.goto('https://eklipse.gg/login');

  await page.getByPlaceholder('Email Address').fill(email);

  await page.getByPlaceholder('Password').fill(pass);

  await page.getByRole('button', { name: 'Sign In' }).click();

  expect(page.getByRole('heading', { name: 'Login Failed' })).toBeVisible()

  
});

test('User failed to login with wrong password', async ({ page }) => {

  const email = 'testertechnical@yopmail.com';
  const pass = 'test1234';

  await page.goto('https://eklipse.gg/login');

  await page.getByPlaceholder('Email Address').fill(email);

  await page.getByPlaceholder('Password').fill(pass);

  await page.getByRole('button', { name: 'Sign In' }).click();

  expect(page.getByRole('heading', { name: 'Login Failed' })).toBeVisible()

});

function getByRole(arg0: string) {
  throw new Error('Function not implemented.');
}
