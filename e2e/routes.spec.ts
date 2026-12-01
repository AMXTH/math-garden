import { test, expect } from '@playwright/test';

const ROUTES = ['/', '/map', '/growth', '/more', '/course/fractions-1', '/course/fractions-2', '/course/calc-2', '/lesson/f2-adding-different',
  '/lesson/dr4-symmetry', '/lesson/a1-two-step', '/placement', '/session/full', '/session/quick', '/dictionary', '/puzzles', '/puzzle/ebbinghaus',
  '/settings', '/practice/solve-two-step', '/notes', '/course/dr-kaprekar', '/lesson/kp2-center-nine', '/lesson/kp5-atlas', '/lesson/rf4-fibonacci-circle', '/lesson/n2-zero-balance', '/lesson/l1-symbols', '/lesson/p1-zero-negative'];

for (const scheme of ['light', 'dark'] as const) {
  test(`every route renders without errors or sideways scroll (${scheme})`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 384, height: 832 }, colorScheme: scheme });
    const page = await ctx.newPage();
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)/.test(m.text())) errors.push(m.text()); });
    for (const r of ROUTES) {
      await page.goto(r);
      await page.waitForLoadState('networkidle');
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(sw, `${r} scrollWidth`).toBeLessThanOrEqual(384);
      await expect(page.locator('#root')).not.toBeEmpty();
    }
    expect(errors).toEqual([]);
    await ctx.close();
  });
}

test('works offline after the first visit', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 384, height: 832 } });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await page.reload();
  await page.waitForLoadState('networkidle');
  await ctx.setOffline(true);
  await page.goto('/lesson/dr1-meet-the-digital-root');
  await expect(page.getByText('Here’s a little ritual')).toBeVisible();
  await ctx.close();
});

test('reduced motion is respected', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 384, height: 832 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/lesson/f1-what-is-a-fraction');
  const dur = await page.locator('.lesson-body').evaluate((el) => getComputedStyle(el).animationDuration);
  expect(parseFloat(dur)).toBeLessThan(0.01);
  await ctx.close();
});
