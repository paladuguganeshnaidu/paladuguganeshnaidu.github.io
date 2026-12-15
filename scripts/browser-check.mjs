import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve('dist');
const types = {
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
};
const server = http
  .createServer(async (req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    try {
      const file = path.join(root, p);
      res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
      res.end(await fs.readFile(file));
    } catch {
      res.statusCode = 404;
      res.end('Not found');
    }
  })
  .listen(4321, '127.0.0.1');
let browser;
try {
  browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : { channel: 'chrome' }),
    headless: true,
  });
  const errors = [];
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('https://api.github.com/**', (route) => route.abort());
  await page.goto('http://127.0.0.1:4321/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600);
  const requests = await page.evaluate(() =>
    [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')].map((r) => ({
      name: r.name,
      bytes: r.encodedBodySize,
    })),
  );
  assert(!requests.some((r) => r.name.includes('three.module')));
  const total = requests.reduce((sum, r) => sum + r.bytes, 0);
  assert(total < 250000, 'Home exceeds initial 250 kB budget');
  console.log('Home initial response bodies:', total, 'bytes');
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), 'light');
  assert.equal(await page.locator('.years a').count(), 3);
  assert(await page.locator('.tagline a').isVisible());
  assert(await page.evaluate(() => document.fonts.check('48px Newsreader')));
  assert.equal(await page.locator('canvas').count(), 0);
  await page.locator('a[href="#remote"]').click();
  assert(await page.locator('#remote').isVisible());
  assert(await page.locator('#local').isHidden());
  await page.locator('a[href="#local"]').click();
  assert(await page.locator('#local').isVisible());
  await fs.mkdir('work', { recursive: true });
  for (const el of await page.locator('[data-reveal],#infrastructure').all()) {
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(900);
  await page.screenshot({ path: 'work/home-desktop.png', fullPage: true });
  assert.equal(await page.locator('.hero-profile-panel').count(), 1);
  assert(
    await page
      .locator('.hero-profile-frame img')
      .evaluate((img) => img.naturalWidth > 0 && img.naturalHeight > 0),
    'Original portrait did not load',
  );
  assert.equal(
    await page.locator('.hero-profile-frame .profile-label').count(),
    0,
    'Portrait should not be overlaid with text',
  );
  await page.getByRole('button', { name: 'Pause motion' }).click();
  assert.equal(
    await page.getByRole('button', { name: 'Resume motion' }).getAttribute('aria-pressed'),
    'true',
  );
  await page.getByRole('button', { name: 'Resume motion' }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(1100);
  await page.screenshot({ path: 'work/home-mobile.png', fullPage: true });
  assert(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    'Mobile horizontal overflow',
  );
  await page.getByRole('button', { name: 'Open navigation' }).click();
  assert.equal(
    await page.getByRole('button', { name: 'Close navigation' }).getAttribute('aria-expanded'),
    'true',
  );
  await page.keyboard.press('Escape');
  await page.goto('http://127.0.0.1:4321/work/');
  await page.getByRole('button', { name: 'Active', exact: true }).click();
  assert(await page.locator('[data-type="built"]').first().isHidden());
  assert(await page.getByRole('heading', { name: 'TuxNest', exact: true }).isVisible());
  const search = page.getByRole('searchbox');
  await search.scrollIntoViewIfNeeded();
  await page.getByText('Last available GitHub data').waitFor();
  const count = await page.locator('.repo-list a').count();
  assert(count > 0);
  await search.fill('tuxnestdesktop-releases');
  assert.equal(await page.locator('.repo-list a:visible').count(), 1);
  await search.fill('no-match-test-query-xyz');
  assert(await page.getByRole('status').isVisible());
  await search.clear();
  assert.equal(await page.locator('.repo-list a:visible').count(), count);
  await page.goto('http://127.0.0.1:4321/roadmap/');
  assert.equal(await page.locator('details.phase').count(), 28);
  await page.locator('details.phase').first().locator('summary').click();
  assert.equal(await page.locator('details.phase').first().getAttribute('open'), '');
  await page.screenshot({ path: 'work/roadmap-mobile.png', fullPage: true });
  await page.goto('http://127.0.0.1:4321/about.html#contact');
  await page.waitForURL('**/about/#contact');
  const reduced = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await reduced.goto('http://127.0.0.1:4321/');
  assert(await reduced.locator('h1').isVisible());
  assert(await reduced.locator('#motion-toggle').isHidden());
  await reduced.route('https://api.github.com/**', (route) =>
    route.fulfill({
      json: [
        {
          owner: { login: 'paladuguganeshnaidu' },
          name: 'new-project',
          pushed_at: '2026-10-01',
          private: false,
          visibility: 'public',
        },
      ],
    }),
  );
  await reduced.locator('#repositories').scrollIntoViewIfNeeded();
  await reduced.getByText('new-project').waitFor();
  assert.equal(await reduced.locator('.repo-list a').count(), 1);
  const nojs = await browser.newPage({ javaScriptEnabled: false });
  await nojs.goto('http://127.0.0.1:4321/roadmap/');
  assert.equal(await nojs.locator('details.phase').count(), 28);
  await nojs.locator('details.phase').first().locator('summary').click();
  assert(await nojs.locator('details.phase').first().locator('.phase-body').isVisible());
  for (const route of [
    'about',
    'work',
    'lab',
    'journey',
    'research',
    'sihresearch',
    'certifications',
    'tuxnest',
    'lomvren',
    'resume',
    'myworld',
  ]) {
    await page.goto('http://127.0.0.1:4321/' + route + '/');
    assert(await page.locator('h1').isVisible(), 'Missing heading ' + route);
    assert(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      'Mobile overflow ' + route,
    );
  }
  await page.goto('http://127.0.0.1:4321/journey/');
  await page.locator('.journal nav a[href="#third-year"]').click();
  await page.waitForTimeout(1200);
  assert.equal(await page.locator('.journal a[aria-current="location"]').getAttribute('href'), '#third-year');
  assert(await page.locator('#third-year').evaluate((el) => el.getBoundingClientRect().top >= 120));
  await page.goto('http://127.0.0.1:4321/space/');
  await page.waitForTimeout(1500);
  await page.locator('[data-milestone="3"]').click();
  assert.equal(await page.locator('#space-title').textContent(), 'ClinchWorks');
  assert.equal(await page.locator('.space-roadmap a').count(), 28);
  await page.locator('.nav-contact').click();
  assert(await page.locator('#contact-dialog').isVisible());
  assert.equal(await page.locator('#contact-dialog .contact-option').count(), 2);
  assert(
    (await page.locator('#contact-dialog .contact-option').first().getAttribute('href')).startsWith(
      'mailto:',
    ),
  );
  await page.keyboard.press('Escape');
  assert(await page.locator('#contact-dialog').isHidden());
  await page.screenshot({ path: 'work/space-mobile.png', fullPage: true });
  await page.goto('http://127.0.0.1:4321/tuxnest/');
  assert(await page.getByRole('heading', { name: /TuxNest/ }).isVisible());
  assert(await page.getByText('Creator · Owner · Lead Developer', { exact: true }).isVisible());
  assert.equal(await page.getByRole('link', { name: 'View source repository ↗' }).count(), 1);
  await page.goto('http://127.0.0.1:4321/lomvren/');
  await page.waitForURL('**/tuxnest/');
  assert.deepEqual(errors, []);
  console.log(
    'Desktop/mobile, light theme, journey navigation, motion pause, mobile menu, filters, roadmap, legacy redirects, reduced motion and no-JS roadmap passed.',
  );
} finally {
  await browser?.close();
  server.close();
}
