import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  // These checks cover DOM colors and input; avoid software-rendering 3D scenes.
  args: ['--disable-webgl'],
});
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(process.env.TEST_URL || 'http://127.0.0.1:4192/BirthdaySamu/', { waitUntil: 'networkidle' });
  await page.locator('#enter-birthday').click();
  await page.locator('#birthday-welcome').waitFor({ state: 'hidden' });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  const samples = await page.evaluate(async () => {
    document.querySelector('.hero').dispatchEvent(new WheelEvent('wheel', { deltaY: 480, bubbles: true, cancelable: true }));
    const values = [];
    for (let i = 0; i < 20; i++) {
      await new Promise(requestAnimationFrame);
      values.push(scrollY);
    }
    return values;
  });
  assert(samples.some(y => y > 0 && y < 480), 'Wheel input should animate through intermediate positions');
  assert(samples.every((y, i) => y <= 480 && (!i || y >= samples[i - 1])), 'Wheel easing must not reverse or overshoot');
  await page.waitForFunction(() => Math.abs(scrollY - 480) <= 1);
  await page.mouse.move(600, 400);
  await page.mouse.wheel(0, 300);
  await page.waitForFunction(() => Math.abs(scrollY - 780) <= 1);

  await page.locator('.hero-actions a').evaluate(node => node.click());
  await page.waitForFunction(() => document.activeElement.id === 'memories');
  assert(Math.abs(await page.locator('#memories').evaluate(node => node.getBoundingClientRect().top) - 24) <= 2);

  // Wheel input should take over a long anchor animation immediately.
  await page.locator('.back-top').evaluate(node => node.click());
  await page.waitForTimeout(80);
  const interruptedTarget = await page.evaluate(() => {
    const expected = scrollY + 240;
    document.body.dispatchEvent(new WheelEvent('wheel', { deltaY: 240, bubbles: true, cancelable: true }));
    return expected;
  });
  await page.waitForFunction(y => Math.abs(scrollY - y) <= 1, interruptedTarget);

  await page.locator('#open-gallery').evaluate(node => node.click());
  const behindDialog = await page.evaluate(() => scrollY);
  await page.locator('#gallery-dialog').hover();
  await page.mouse.wheel(0, 400);
  await page.waitForFunction(() => document.querySelector('#gallery-dialog').scrollTop > 0);
  assert.equal(await page.evaluate(() => scrollY), behindDialog, 'Dialog scrolling must not move the page behind it');
  await page.keyboard.press('Escape');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.evaluate(() => {
    const event = new WheelEvent('wheel', { deltaY: 200, bubbles: true, cancelable: true });
    document.body.dispatchEvent(event);
    return event.defaultPrevented;
  }), false, 'Reduced motion should use native scrolling');
  await page.locator('.back-top').evaluate(node => node.click());
  assert.equal(await page.evaluate(() => document.activeElement.id), 'home');

  const colors = await page.evaluate(() => ({
    ribbon: getComputedStyle(document.querySelector('.love-ribbon span')).color,
    surprise: getComputedStyle(document.querySelector('.surprise-section .center-heading > p')).color,
    memories: getComputedStyle(document.querySelector('.memories')).backgroundColor,
    closing: getComputedStyle(document.querySelector('.closing-note')).backgroundColor,
  }));
  function luminance(rgb) {
    const channels = rgb.match(/\d+/g).slice(0, 3).map(Number).map(c => {
      const value = c / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }
  function contrast(a, b) {
    const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (values[0] + 0.05) / (values[1] + 0.05);
  }
  assert(contrast(colors.ribbon, 'rgb(227, 207, 241)') >= 4.5, 'Ribbon text should contrast with its lavender surface');
  assert(contrast(colors.surprise, 'rgb(85, 52, 118)') >= 4.5, 'Surprise copy should contrast with purple');
  assert.equal(colors.memories, 'rgba(0, 0, 0, 0)', 'Memories should share the page background');
  assert.equal(colors.closing, 'rgba(0, 0, 0, 0)', 'Closing should share the page background');

  await fs.mkdir('artifacts', { recursive: true });
  await page.locator('#surprise').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'artifacts/theme-surprise.png', animations: 'disabled' });
  await page.locator('#memories').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'artifacts/theme-memories.png', animations: 'disabled' });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `No overflow at ${width}px`);
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ wheel: 'smooth', anchors: 'passed', interruption: 'passed', dialogs: 'native', reducedMotion: 'passed', contrast: 'passed', colors, errors }));
} finally {
  await browser.close();
}
