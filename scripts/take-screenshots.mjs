// Takes the home page carousel's pictures from the live app into public/images.
// Needs Playwright: PLAYWRIGHT=<folder of an installed @playwright/test> node scripts/take-screenshots.mjs
import { createRequire } from 'node:module';
import sharp from 'sharp';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? '@playwright/test');

const browser = await chromium.launch();

// A first visit opens the app's own sample drawing.
async function take(name, theme, prepare = async () => {}) {
  const context = await browser.newContext({ viewport: { width: 1360, height: 828 }, deviceScaleFactor: 2, locale: 'en-US' });
  await context.addInitScript(value => localStorage.setItem('theme', value), theme);
  await context.route(/googletagmanager|google-analytics|sentry|doubleclick|googlesyndication/, route => route.abort());
  const page = await context.newPage();
  await page.goto('https://app.kulmanlab.com/');
  await page.waitForTimeout(2500);
  await prepare(page);
  await sharp(await page.screenshot()).webp({ quality: 85 }).toFile(`public/images/${name}.webp`);
  await context.close();
}

await Promise.all([
  take('app-model-dark', 'dark'),
  take('app-model-light', 'light'),
  take('app-layout', 'dark', async page => {
    await page.getByText('LAYOUT1').first().click();
    await page.waitForTimeout(1500);
  }),
]);
await browser.close();
