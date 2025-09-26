import { test, expect } from '@playwright/test';
import { login } from '../state/login.ts';

test.beforeEach(async ({ page }) => {
  await login(page, 'testerTechnical@yopmail.com', 'testing123');
});

test('User successfully view connection status', async ({ page }) => {

    await page.getByRole('button', { name: /connect/i }).click();

const connectionTitle = page.locator('.connection-title');
    await expect(connectionTitle).toHaveText('Connection Status');


//    await page.waitForTimeout(4000); 
});

test('User successfully view giveaway alert', async ({ page }) => {

  await page.getByRole('button', { name: 'Enter Now'}).click();

  expect(page.getByRole('heading', { name: '🚨 FREE 4k Webcams for 3 Winners 🚨'})).toHaveText('🚨 FREE 4k Webcams for 3 Winners 🚨');
});

test('User successfully view notification prompt', async ({ page }) => {

const bellLink = page.locator('a.nav-link:has(.ic-bell)').first();
await expect(bellLink).toBeVisible();
await bellLink.click();

const notiTitle = page.locator('.notification-panel-title .text-noti').first();
await expect(notiTitle).toHaveText('Notification');


})