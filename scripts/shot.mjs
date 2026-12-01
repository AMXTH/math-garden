// Dev helper: screenshot a route at phone size. Usage: node scripts/shot.mjs <url> <out.png> [full=0|1] [scheme] [clicks...]
import { chromium } from 'playwright';
const [,, url, out, full = '0', scheme = 'light', ...clicks] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 384, height: 832 }, colorScheme: scheme, deviceScaleFactor: 1 });
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
await p.goto(url, { waitUntil: 'networkidle' });
for (const c of clicks) {
  if (c.startsWith('label=')) await p.getByLabel(c.slice(6), { exact: true }).first().click();
  else if (c.startsWith('text=')) await p.getByText(c.slice(5)).first().click();
  else await p.getByRole('button', { name: c, exact: true }).first().click();
  await p.waitForTimeout(150);
}
await p.waitForTimeout(500);
await p.screenshot({ path: out, fullPage: full === '1' });
console.log('scrollWidth', await p.evaluate(() => document.documentElement.scrollWidth), 'errors', JSON.stringify(errs));
await b.close();
