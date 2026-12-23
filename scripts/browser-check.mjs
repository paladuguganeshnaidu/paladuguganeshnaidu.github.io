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
  await page.waitForTimeout(1400);

  const requests = await page.evaluate(() =>
    [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')].map((r) => ({
      name: r.name,
      bytes: r.encodedBodySize,
    })),
  );
  assert(!requests.some((r) => r.name.includes('three.module')));
  const total = requests.reduce((sum, r) => sum + r.bytes, 0);
  assert(total < 250000, 'Home exceeds initial 250 kB budget: ' + total);
  console.log('Home initial response bodies:', total, 'bytes');

  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), 'light');
  assert.equal(await page.locator('.service-row').count(), 4);
  assert.equal(await page.locator('.featured-card').count(), 4);
  assert.equal(await page.locator('.highlight').count(), 4);
  assert.equal(await page.locator('.thought-card').count(), 2);
  assert(await page.locator('.bio-lead').isVisible());
  assert.equal(await page.locator('.hero-actions a[href="/resume/"]').count(), 1);
  assert.equal(await page.locator('.hero-links a').count(), 2);
  assert.equal(await page.locator('.repo-list a').count(), 5);
  assert(await page.evaluate(() => document.fonts.check('48px "Archivo Variable"')));
  assert.equal(await page.locator('canvas').count(), 0);

  await fs.mkdir('work', { recursive: true });
  for (const el of await page.locator('[data-reveal], #contact').all()) {
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(900);
  await page.screenshot({ path: 'work/home-desktop.png', fullPage: true });

  assert(
    await page
      .locator('.portrait-hero img')
      .evaluate((img) => img.naturalWidth > 0 && img.naturalHeight > 0),
    'Hero portrait did not load',
  );
  await page.locator('.hero-actions a[href="#featured-projects"]').click();
  await page.waitForURL('**/#featured-projects');
  await page.locator('#contact-form button[type="submit"]').click();
  assert.match(await page.locator('#contact-status').innerText(), /valid email/);
  await page.locator('#copy-email-btn').click();
  await page.locator('#contact-status').filter({hasText: 'paladuguganeshnaidu@gmail.com'}).waitFor();
  await page.goto('http://127.0.0.1:4321/about/');
  assert(
    await page
      .locator('.portrait-bio img')
      .evaluate((img) => img.naturalWidth > 0 && img.naturalHeight > 0),
    'Bio portrait did not load',
  );

  await page.goto('http://127.0.0.1:4321/');
  // Floating navbar open/close
  await page.getByRole('button', { name: 'Open navigation' }).click();
  assert.equal(
    await page.getByRole('button', { name: 'Close navigation' }).getAttribute('aria-expanded'),
    'true',
  );
  await page.keyboard.press('Escape');
  assert.equal(
    await page.getByRole('button', { name: 'Open navigation' }).getAttribute('aria-expanded'),
    'false',
  );

  // Motion toggle
  await page.getByRole('button', { name: 'Pause motion' }).click();
  assert.equal(
    await page.getByRole('button', { name: 'Resume motion' }).getAttribute('aria-pressed'),
    'true',
  );
  await page.getByRole('button', { name: 'Resume motion' }).click();

  // Mobile viewport check
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'work/home-mobile.png', fullPage: true });
  assert(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    'Mobile horizontal overflow on home',
  );

  // Work filters & GitHub repos search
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

  // Case study route
  await page.goto('http://127.0.0.1:4321/work/tuxnest/');
  assert(await page.getByRole('heading', { name: 'TuxNest', exact: true }).isVisible());

  // Desktop subpage visual snapshots
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const [slug, out] of [
    ['work', 'work/work-desktop.png'],
    ['work/tuxnest', 'work/case-study-desktop.png'],
    ['about', 'work/about-desktop.png'],
    ['tuxnest', 'work/tuxnest-desktop.png'],
  ]) {
    await page.goto(`http://127.0.0.1:4321/${slug}/`);
    await page.waitForTimeout(500);
    await page.screenshot({ path: out });
  }
  await page.setViewportSize({ width: 390, height: 844 });

  // Roadmap 28 phases
  await page.goto('http://127.0.0.1:4321/roadmap/');
  assert.equal(await page.locator('details.phase').count(), 28);
  await page.locator('details.phase').first().locator('summary').click();
  assert.equal(await page.locator('details.phase').first().getAttribute('open'), '');

  // Legacy redirect
  await page.goto('http://127.0.0.1:4321/about.html#contact');
  await page.waitForURL('**/about/#contact');

  // Reduced motion + live GitHub API mock
  const reduced = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await reduced.goto('http://127.0.0.1:4321/');
  assert(await reduced.locator('h1').isVisible());
  assert(await reduced.locator('#motion-toggle').isHidden());
  await reduced.goto('http://127.0.0.1:4321/work/');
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

  // No-JS roadmap
  const nojs = await browser.newPage({ javaScriptEnabled: false });
  await nojs.goto('http://127.0.0.1:4321/roadmap/');
  assert.equal(await nojs.locator('details.phase').count(), 28);
  await nojs.locator('details.phase').first().locator('summary').click();
  assert(await nojs.locator('details.phase').first().locator('.phase-body').isVisible());

  // All routes zero horizontal overflow on mobile
  for (const route of [
    'about',
    'work',
    'work/tuxnest',
    'work/tuxnest-websites',
    'lab',
    'journey',
    'research',
    'sihresearch',
    'certifications',
    'tuxnest',
    'lomvren',
    'resume',
    'myworld',
    'space',
  ]) {
    await page.goto('http://127.0.0.1:4321/' + route + '/');
    assert(await page.locator('h1').isVisible(), 'Missing heading ' + route);
    assert(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      'Mobile overflow ' + route,
    );
  }

  // Journey nav click
  await page.goto('http://127.0.0.1:4321/journey/');
  await page.locator('.journal nav a[href="#third-year"]').click();
  await page.waitForTimeout(1200);
  assert.equal(await page.locator('.journal a[aria-current="location"]').getAttribute('href'), '#third-year');
  assert(await page.locator('#third-year').evaluate((el) => el.getBoundingClientRect().top >= 120));

  // Space milestone click
  await page.goto('http://127.0.0.1:4321/space/');
  await page.waitForTimeout(1000);
  await page.locator('[data-milestone="3"]').click();
  assert.equal(await page.locator('#space-title').textContent(), 'ClinchWorks');
  assert.equal(await page.locator('.space-roadmap a').count(), 28);

  // TuxNest page + compute switcher
  await page.goto('http://127.0.0.1:4321/tuxnest/');
  assert(await page.getByRole('heading', { name: /TuxNest/, level: 1 }).isVisible());
  assert(await page.getByText('Creator · Owner · Lead Developer', { exact: true }).isVisible());
  assert.equal(await page.getByRole('link', { name: 'View source repository ↗' }).count(), 1);
  assert.equal(await page.locator('a[href*="apps.microsoft.com/detail/"]').count(), 1);
  assert.equal(await page.locator('a[href*="marketplace.visualstudio.com/items"]').count(), 1);
  await page.locator('[data-mode="local"]').press('ArrowRight');
  assert(await page.locator('#remote').isVisible());
  await page.keyboard.press('Home');
  assert(await page.locator('#local').isVisible());
  await page.locator('[data-mode="remote"]').click();
  assert(await page.locator('#remote').isVisible());
  assert(await page.locator('#local').isHidden());
  await page.locator('[data-mode="local"]').click();
  assert(await page.locator('#local').isVisible());

  await page.goto('http://127.0.0.1:4321/lomvren/');
  await page.waitForURL('**/tuxnest/');

  assert.deepEqual(errors, []);
  console.log(
    'Desktop/mobile, Archivo font, contact controls, journey navigation, motion pause, navigation menu, filters, case studies, roadmap, TuxNest compute toggle, reduced motion and no-JS roadmap passed.',
  );
} finally {
  await browser?.close();
  server.close();
}
