import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://eklipse.gg/');
});

test('User successfully open eklipse website', async ({ page }) => {

  await expect(page).toHaveURL('https://eklipse.gg/');

  const logo = page.locator('//html/body/header/div/div/div[1]/div/a/img[1]');
  await expect(logo).toBeVisible();

  await page.waitForTimeout(2000);
});

test('User successfully view start learn free trial page', async ({ page }) => {
    
    await Promise.all([
        page.waitForNavigation({ waitUntil: 'networkidle' }), 
        page.getByRole('link', { name: 'Start for Free' }).click()
    ]);

    await expect(page).toHaveURL(/app\.eklipse\.gg\/register/);

    await expect(page.getByText('Get started on Eklipse')).toBeVisible();
 

});

test('User successfully view premium plan page', async ({ page }) => {

    await page.getByRole('link', { name: 'Learn Premium' }).click();

    await expect(page.url()).toContain('https://eklipse.gg/premium');

    await expect(page.getByText('Features & Pricing')).toBeVisible();
    
    await page.waitForTimeout(2000);
});