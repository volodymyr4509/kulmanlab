// Records the home page demo from the live app into public/images/demo.mp4, demo.gif and demo-poster.webp.
// Needs ffmpeg and Playwright: PLAYWRIGHT=<folder of an installed @playwright/test> node scripts/record-demo.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? '@playwright/test');

const FPS = 20;
const OUT = 'public/images';
// Toolbar buttons at a 1240×720 window.
const TOOL = { rectangle: [61, 76], circle: [89, 48], offset: [303, 76], fillet: [359, 76], linear: [400, 63], diameter: [463, 48] };
const POINTER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="22" height="28"><path d="M2 2v20l5-4 3.500 8 4-1.700-3.500-8H18z" fill="#fff" stroke="#111" stroke-width="1.500"/></svg>');

/** Drives the app one video frame at a time, so the recording is smooth however slow the machine is. */
class Recorder {
  constructor(page) {
    this.page = page;
    this.folder = mkdtempSync(join(tmpdir(), 'demo-'));
    this.frames = 0;
    this.at = [620, 400];
  }

  async frame() {
    // Screenshots leave the browser's cursor out. Over the drawing it is the app's crosshair, an image
    // in the page's CSS; when the app hides it, it is drawing one of its own on the canvas.
    await this.page.evaluate(async ([x, y, arrow]) => {
      const pointer = document.getElementById('demo-pointer');
      const under = document.elementFromPoint(x, y);
      const cursor = under?.tagName === 'CANVAS' ? getComputedStyle(under).cursor : '';
      const [, image, left, top] = cursor.match(/url\("(.*?)"\) (\d+) (\d+)/) ?? [null, arrow, 2, 2];
      pointer.style.display = cursor === 'none' ? 'none' : 'block';
      pointer.style.transform = `translate(${x - left}px, ${y - top}px)`;
      if (pointer.src !== image) {
        pointer.src = image;
        await pointer.decode();
      }
    }, [...this.at, POINTER]);
    const shot = await this.page.screenshot({ type: 'jpeg', quality: 95 });
    writeFileSync(join(this.folder, `${String(this.frames++).padStart(4, '0')}.jpg`), shot);
  }

  async hold(seconds) {
    for (let i = 0; i < seconds * FPS; i++) await this.frame();
  }

  async move(to, seconds = 0.6) {
    const from = this.at;
    const steps = Math.round(seconds * FPS);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const ease = t * t * (3 - 2 * t);
      this.at = from.map((v, axis) => v + (to[axis] - v) * ease);
      await this.page.mouse.move(...this.at);
      await this.frame();
    }
  }

  async click(to, seconds) {
    await this.move(to, seconds);
    await this.hold(0.15);
    await this.page.mouse.down();
    await this.page.mouse.up();
    await this.hold(0.25);
  }

  async type(text) {
    for (const key of text) {
      await this.page.keyboard.press(key);
      await this.hold(0.1);
    }
    await this.hold(0.2);
    await this.page.keyboard.press('Enter');
    await this.hold(0.35);
  }

  ffmpeg(output, ...args) {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', join(this.folder, '%04d.jpg'), ...args, output]);
  }
}

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1240, height: 720 }, deviceScaleFactor: 1.5, colorScheme: 'dark', locale: 'en-US' });
await context.route(/googletagmanager|google-analytics|sentry|doubleclick|googlesyndication/, route => route.abort());
const page = await context.newPage();
await page.goto('https://app.kulmanlab.com/');
await page.waitForTimeout(2500);
await page.mouse.click(49, 14); // New File, off camera
await page.waitForTimeout(1500);

const readout = async (x, y) => {
  await page.mouse.move(x, y);
  await page.waitForTimeout(200);
  const text = await page.evaluate(() => document.body.innerText);
  return text.match(/X:\s*(-?[\d.]+)\s*Y:\s*(-?[\d.]+)/i).slice(1).map(Number);
};
const [a, b] = [await readout(300, 560), await readout(1100, 160)];
const scale = 800 / (b[0] - a[0]);
/** Where a drawing point is on the screen. */
const on = (x, y) => [300 + (x - a[0]) * scale, 560 - (y - a[1]) * scale];

await page.evaluate(src => {
  const pointer = Object.assign(document.createElement('img'), { id: 'demo-pointer', src });
  pointer.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;pointer-events:none';
  document.body.append(pointer);
}, POINTER);

const rec = new Recorder(page);
await page.mouse.move(...rec.at);
await rec.hold(0.5);

await rec.click(TOOL.rectangle);
await rec.move(on(60, 100), 0.5);
await rec.type('0,0');
await rec.move(on(200, 90), 0.5);
await rec.type('240,130');

await rec.click(TOOL.fillet);
await rec.move(on(150, 100), 0.4);
await rec.type('30');
await rec.click(on(185, 130), 0.4);
await rec.click(on(240, 75), 0.6);
await page.keyboard.press('Escape');

await rec.click(TOOL.circle);
await rec.move(on(90, 80), 0.5);
await rec.type('80,65');
await rec.move(on(108, 85), 0.4);
await rec.type('35');

await rec.click(TOOL.offset);
await rec.move(on(150, 110), 0.4);
await rec.type('12');
await rec.click(on(150, 130), 0.4);
await rec.click(on(160, 112), 0.5);
await page.keyboard.press('Escape');

await rec.click(TOOL.linear);
await rec.click(on(0, 0));
await rec.click(on(240, 0));
await rec.click(on(130, -25), 0.5);

await rec.click(TOOL.linear);
await rec.click(on(0, 0));
await rec.click(on(0, 130), 0.5);
await rec.click(on(-45, 70), 0.5);

await rec.click(TOOL.diameter);
await rec.click(on(80 + 35 * Math.SQRT1_2, 65 + 35 * Math.SQRT1_2));
await rec.click(on(135, 165), 0.6);

await rec.move(on(300, 30), 0.6);
await rec.hold(2);
await browser.close();

console.log(`${rec.frames} frames, ${rec.frames / FPS} s`);
rec.ffmpeg(`${OUT}/demo.mp4`, '-vf', 'scale=1860:1080', '-c:v', 'libx264', '-crf', '23', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart');
rec.ffmpeg(`${OUT}/demo.gif`, '-vf', 'fps=10,scale=1240:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle');
await sharp(join(rec.folder, `${String(rec.frames - 1).padStart(4, '0')}.jpg`)).resize(1240).webp({ quality: 82 }).toFile(`${OUT}/demo-poster.webp`);
