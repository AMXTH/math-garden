import { test, expect } from '@playwright/test';

test('resumes lesson at saved step after reload', async ({ page }) => {
  await page.goto('/lesson/f1-what-is-a-fraction');
  for (const i of [1, 2, 3]) await page.getByLabel(`piece ${i} of 4`).click();
  await page.getByRole('button', { name: 'Check' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('You just made a fraction')).toBeVisible();
  await page.waitForTimeout(600);
  await page.reload();
  await expect(page.getByText('You just made a fraction')).toBeVisible();
});

test('fraction keypad and misconception feedback', async ({ page }) => {
  await page.goto('/lesson/f1-what-is-a-fraction');
  // jump straight to the pizza question by completing earlier steps
  for (const i of [1, 2, 3]) await page.getByLabel(`piece ${i} of 4`).click();
  await page.getByRole('button', { name: 'Check' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  for (const i of [1, 2]) await page.getByLabel(`piece ${i} of 6`).click();
  await page.getByRole('button', { name: 'Check' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  for (const k of ['3', '/', '8']) await page.getByRole('button', { name: `key ${k}` }).click();
  await page.getByRole('button', { name: 'Check' }).click();
  await expect(page.getByText('That’s the part you')).toBeVisible();
  await expect(page.locator('html')).toHaveJSProperty('scrollWidth', 384);
});
