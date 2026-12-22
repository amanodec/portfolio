import { test, expect } from '@playwright/test';
import axe from 'axe-core';

test('portfolio renders its work and contact without errors or eager video downloads', async ({ page }) => {
  const errors = [];
  const mediaRequests = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('request', (request) => {
    if (/\.(mp4|mov)(\?|$)/.test(request.url())) mediaRequests.push(request.url());
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Aman Works.');
  await expect(page.locator('.panel, .picture, .clients a')).toHaveCount(5);
  await expect(page.locator('.contact-button').first()).toHaveAttribute('href', /^mailto:/);
  await page.locator('#zestt').scrollIntoViewIfNeeded();
  await expect
    .poll(() => page.locator('.sunset').evaluate((image) => image.complete && image.naturalWidth > 0))
    .toBe(true);
  expect(mediaRequests).toEqual([]);
  expect(errors).toEqual([]);
});

test('desk shortcuts, light and receipt printer respond to interaction', async ({ page }) => {
  await page.goto('/');
  await page.locator('.lamp').click();
  await expect(page.locator('html')).toHaveClass(/night/);
  await expect(page.locator('.lamp')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('.person').click();
  await expect(page.locator('.speech')).toContainText('Kolkata');
  await page.locator('.printer').click();
  await expect(page).toHaveURL(/#work$/);
  await page.locator('#print').click();
  await expect(page.locator('.slip mark')).toHaveText('The Night Owl');
  await expect(page.locator('.total b').first()).toHaveText('3h 00m');
  await page.locator('#keepsake').click();
  await expect(page.locator('#souvenir')).toBeVisible();
  await expect(page.locator('.stub dd')).toHaveText(['1', '0', '1', '0']);
  const download = page.waitForEvent('download');
  await page.locator('#save').click();
  expect((await download).suggestedFilename()).toBe('aman-works-receipt.png');
  await page.keyboard.press('Escape');
  await expect(page.locator('#keepsake')).toBeFocused();
});

test('sample order reflects only the chosen dishes and resets', async ({ page }) => {
  await page.goto('/#zestt');
  await expect(page.locator('#order')).toBeDisabled();
  await page.locator('.choices button').first().click();
  await expect(page.locator('#order')).toHaveText('Send 1 item to kitchen');
  await page.locator('.choices button').last().click();
  await expect(page.locator('#order')).toHaveText('Send 2 items to kitchen');
  await page.locator('#order').click();
  await expect(page.locator('.ticket li')).toHaveText(['1 × Masala fries', '1 × Cold coffee']);
  await expect(page.locator('.ticket output')).toHaveText('Preparing your order');
  await page.locator('.ticket button').click();
  await expect(page.locator('#order')).toBeDisabled();
  await expect(page.locator('#order')).toHaveText('Send to kitchen');
  await expect(page.locator('.ticket')).toBeHidden();
});

test('wedding poster opens and links to the invitation', async ({ page }) => {
  await page.goto('/#wedding-save-the-date');
  await page.locator('#reveal').press('Enter');
  await expect(page.locator('.poster')).toHaveClass(/drawn/);
  await expect(page.locator('#reveal')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('.poster').click();
  await expect(page.locator('.poster')).not.toHaveClass(/drawn/);
  await expect(page.locator('#reveal')).toHaveAttribute('aria-pressed', 'false');
  await page.locator('.poster').click();
  await expect(page.locator('.poster')).toHaveClass(/drawn/);
  await expect(page.locator('.picture a')).toHaveAttribute('href', 'https://meenakshiwedsdivyam.in/');
});

test('mobile navigation closes with Escape and opens the lab', async ({ page }) => {
  test.skip(page.viewportSize().width > 760, 'Compact navigation only');
  await page.goto('/');
  const toggle = page.locator('.menu-toggle');
  await toggle.click();
  await expect(page.locator('#menu .close')).toBeFocused();
  await expect(page.locator('#menu:modal')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.locator('#menu a[href="#lab"]').click();
  await expect(page.locator('#menu')).toBeHidden();
  await expect(page).toHaveURL(/#lab$/);
  await expect(page.locator('#lab')).toHaveJSProperty('open', true);
});

test('composition lab responds to keyboard, exposes layers, rebuilds, and resets', async ({ page }) => {
  await page.goto('/#lab');
  const type = page.locator('[data-lab-grab="type"]');
  const card = page.locator('[data-lab-grab="card"]');
  await type.focus();
  await page.keyboard.press('ArrowRight');
  await expect
    .poll(() =>
      page.locator('[data-lab]').evaluate((element) => parseFloat(element.style.getPropertyValue('--type-x')))
    )
    .toBeGreaterThan(10);
  await card.click();
  await expect(card).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-lab-colour="cobalt"]').click();
  await expect(page.locator('[data-lab-colour="cobalt"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-lab-rebuild]').click();
  await expect(card).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('[data-lab-edition]')).toHaveText('002');
  await expect(page.locator('[data-lab-state]')).toHaveText('Composed by you');
  const download = page.waitForEvent('download');
  await page.locator('[data-lab-save]').click();
  expect((await download).suggestedFilename()).toBe('aman-composition-002.svg');
  await page.locator('[data-lab-reset]').click();
  await expect(page.locator('[data-lab-edition]')).toHaveText('001');
  await expect(page.locator('[data-lab-colour="vermilion"]')).toHaveAttribute('aria-pressed', 'true');
});

test('professional experience remains accessible', async ({ page }) => {
  await page.goto('/#about');
  await page.locator('#developer-experience summary').press('Enter');
  await expect(page.locator('[data-experience="tlx-labs"]')).toContainText('15+ merchant integrations');
});

test('reduced motion follows the system and manual preferences persist', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
  await expect(page.locator('.motion-toggle')).toBeDisabled();
  await page.locator('#lab summary').click();
  await expect(page.locator('[data-lab-rebuild]')).toBeEnabled();
  await page.locator('[data-lab-grab="card"]').click();
  await expect(page.locator('[data-lab]')).toHaveCSS('--lift', '1.0000');
  await expect(page.locator('#contact-title')).toHaveCSS('opacity', '1');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.motion-toggle')).toBeEnabled();
  await page.locator('.motion-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
});

test('walkthrough loads on request and pauses when dismissed', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-open-video]').click();
  const video = page.locator('#video-dialog video');
  await expect(page.locator('#video-dialog')).toBeVisible();
  await expect.poll(() => video.evaluate((element) => element.readyState >= 2)).toBe(true);
  await expect.poll(() => video.evaluate((element) => element.duration)).toBeGreaterThan(10);
  await expect(page.locator('.video-error')).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(page.locator('#video-dialog')).toBeHidden();
  await expect(video).toHaveJSProperty('paused', true);
});

test('layouts stay within the viewport at phone, tablet, and desktop widths', async ({ page }) => {
  for (const width of [320, 360, 390, 430, 700, 701, 760, 761, 768, 960, 961, 1024, 1280, 1440, 1920, 3440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      `overflow at ${width}px`
    ).toBe(true);
    const title = await page.locator('#hero-title').boundingBox();
    expect(title.x).toBeGreaterThanOrEqual(0);
    expect(title.x + title.width).toBeLessThanOrEqual(width);
  }
});

test('key content and native links remain readable without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
    viewport: { width: 390, height: 844 }
  });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('#hero-title')).toBeVisible();
  await expect(page.locator('.desktop-nav a[href="#work"]')).toBeVisible();
  await expect(page.locator('#contact-title')).toHaveCSS('opacity', '1');
  await expect(page.locator('.panel, .picture, .clients a')).toHaveCount(5);
  await page.locator('#developer-experience summary').click();
  await expect(page.locator('[data-experience="tlx-labs"]')).toBeVisible();
  await context.close();
});

test('page passes automated accessibility checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(
    async () =>
      (
        await window.axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] }
        })
      ).violations
  );
  expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual([]);
});

test('night mode preserves automated accessibility checks including lab summary', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('.lamp').click();
  await expect(page.locator('html')).toHaveClass(/night/);
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(
    async () =>
      (
        await window.axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] }
        })
      ).violations
  );
  expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual([]);
});
