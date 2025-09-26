import { test, expect } from '@playwright/test';
import { login } from '../state/login.ts';

test.beforeEach(async ({ page }) => {
  await login(page, 'testerTechnical@yopmail.com', 'testing123');
});

test('User successfully view account settings', async ({ page }) => {

await page.getByRole('listitem')
  .filter({ hasText: 'ProfiletestertesterTechnical@' })
    .getByRole('link').click();

await page.getByRole('menuitem', { 
    name: 'setting-icon Account Settings' }).click();

expect(page).toHaveURL('https://app.eklipse.gg/account');

expect(page.getByRole('heading',
     { name: 'Account Setting' }))
        .toHaveText('Account Setting');

    
});

test('User successfully view plugin settings tab', async ({ page }) => {

await page.getByRole('listitem')
  .filter({ hasText: 'ProfiletestertesterTechnical@' })
    .getByRole('link').click();

await page.getByRole('menuitem', { 
    name: 'setting-icon Account Settings' }).click();

await page.locator('li.account-setting-tab:has-text("Plugin Setting")').click();

// await page.waitForLoadState('networkidle');

expect(page.getByText('Be Right Back',
     { exact: true })).toHaveText('Be Right Back');


    
});

test('User successfully view game settings tab', async ({ page }) => {

await page.getByRole('listitem')
  .filter({ hasText: 'ProfiletestertesterTechnical@' })
    .getByRole('link').click();

await page.getByRole('menuitem', { 
    name: 'setting-icon Account Settings' }).click();

await page.locator('li.account-setting-tab:has-text("Game Setting")').click();

// await page.waitForLoadState('networkidle');

expect(page.getByText(' Valorant',
     { exact: true })).toHaveText('Valorant');

    
});