import { test, expect, type Page } from '@playwright/test';

const cont = (p: Page) => p.getByRole('button', { name: 'Continue' }).click();
const check = (p: Page) => p.getByRole('button', { name: 'Check' }).click();
async function keys(p: Page, s: string) { for (const k of s) await p.getByRole('button', { name: `key ${k}` }).click(); }

test('completes the digital root table lesson', async ({ page }) => {
  await page.goto('/lesson/dr3-the-table');
  await cont(page);
  await page.getByLabel('3 times 3').click(); await check(page); await cont(page);
  await keys(page, '2'); await check(page); await cont(page);
  for (let j = 1; j <= 9; j++) await page.getByLabel(`2 times ${j}`).click();
  await check(page); await cont(page);
  await cont(page);
  await page.getByRole('radio', { name: '9', exact: true }).click(); await check(page); await cont(page);
  await cont(page);
  await keys(page, '3'); await check(page); await cont(page);
  await page.getByRole('radio', { name: /Only 3, 6 and 9/ }).click(); await check(page); await cont(page);
  await cont(page);
  await keys(page, '9'); await check(page); await cont(page);
  await page.getByRole('radio', { name: /every digit/ }).click(); await check(page); await cont(page);
  await expect(page.getByText('Lesson complete')).toBeVisible();
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page).toHaveURL(/\/course\/dr-intro/);
  await expect(page.locator('.lesson-row.done')).toHaveCount(1);
});
