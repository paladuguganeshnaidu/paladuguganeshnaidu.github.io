import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { load } from 'cheerio';
const root = path.resolve('dist');
const files = await fs.readdir(root, { recursive: true });
const htmls = files.filter((f) => f.endsWith('index.html'));
let links = 0;
for (const f of htmls) {
  const $ = load(await fs.readFile(path.join(root, f), 'utf8'));
  assert($('h1').length, 'Missing H1 ' + f);
  assert($('title').text(), 'Missing title ' + f);
  assert($('meta[name=description]').attr('content'), 'Missing description ' + f);
  assert($('link[rel=canonical]').attr('href'), 'Missing canonical ' + f);
  assert($('script[type="application/ld+json"]').length, 'Missing structured data ' + f);
  for (const el of $('a[href],img[src],object[data]').toArray()) {
    const url = $(el).attr('href') || $(el).attr('src') || $(el).attr('data');
    if (!url || !url.startsWith('/')) continue;
    const p = decodeURIComponent(url.split(/[?#]/)[0]);
    const target = path.join(root, p);
    const exists = await fs.stat(target).catch(() => null);
    assert(exists, 'Broken local link ' + url + ' in ' + f);
    if (exists.isDirectory())
      assert(await fs.stat(path.join(target, 'index.html')).catch(() => null), 'Missing route ' + url);
    links++;
  }
}
const road = load(await fs.readFile(path.join(root, 'roadmap/index.html'), 'utf8'));
assert.equal(road('details.phase').length, 28);
const originals = JSON.parse(await fs.readFile('src/data/legacy.json', 'utf8'));
for (const [name, p] of Object.entries(originals)) {
  if (name === 'index') continue;
  const old = load(p.html);
  const current = load(await fs.readFile(path.join(root, name, 'index.html'), 'utf8'));
  for (const heading of old('h3').toArray()) {
    const title = old(heading).text();
    const canonicalTitle = title === 'LOMVREN' || title === 'LocalForge' ? 'TuxNest' : title;
    assert(current.text().includes(canonicalTitle), 'Lost content ' + title);
  }
}
assert.equal(
  (await fs.readFile('public/resume/Paladugu-Ganesh-Naidu-Resume.pdf')).subarray(0, 4).toString(),
  '%PDF',
);
console.log(
  'Verified ' +
    htmls.length +
    ' routes, ' +
    links +
    ' internal links, metadata, retained content, 28 roadmap phases and resume PDF.',
);

const origin = 'https://' + (await fs.readFile('public/CNAME', 'utf8')).trim();
const xml = load(await fs.readFile(path.join(root, 'sitemap.xml'), 'utf8'), { xml: true });
const listed = xml('url > loc')
  .map((i, e) => xml(e).text())
  .get();
const indexable = [];
for (const f of [...htmls, '404.html']) {
  const $ = load(await fs.readFile(path.join(root, f), 'utf8'));
  assert.equal($('h1').length, 1, f + ' must have one heading');
  for (const script of $('script[type="application/ld+json"]').toArray()) {
    assert.equal(JSON.parse($(script).text())['@context'], 'https://schema.org');
  }
  if ($('meta[name=robots]').attr('content').includes('noindex')) continue;
  const route = f.replaceAll(path.sep, '/').slice(0, -'index.html'.length);
  const url = origin + '/' + route;
  assert.equal($('link[rel=canonical]').attr('href'), url);
  assert.equal($('meta[property="og:url"]').attr('content'), url);
  indexable.push(url);
}
assert.deepEqual(listed.sort(), indexable.sort());
const home = load(await fs.readFile(path.join(root, 'index.html'), 'utf8'));
assert.match(home('h1').text(), /Paladugu\s+Ganesh Naidu/);
assert.match(home('.bio-lead').text(), /software engineer/i);
assert(home('main').text().includes('Paladugu Ganesh Naidu'), 'Home main missing Paladugu Ganesh Naidu');
const work = load(await fs.readFile(path.join(root, 'work/index.html'), 'utf8'));
const repos = JSON.parse(await fs.readFile('src/data/repos.json', 'utf8'));
assert(repos.length);
assert.deepEqual(
  home('.repo-list a').map((i, a) => home(a).attr('href')).get(),
  repos.slice(0, 5).map((r) => 'https://github.com/paladuguganeshnaidu/' + r.name),
);
assert.deepEqual(
  work('.repo-list a')
    .map((i, a) => work(a).attr('href'))
    .get(),
  repos.map((r) => 'https://github.com/paladuguganeshnaidu/' + r.name),
);
const { publicRepos } = await import('../src/data/github.js');
const valid = {
  owner: { login: 'paladuguganeshnaidu' },
  name: 'sample',
  pushed_at: '2026-10-01',
  private: false,
  visibility: 'public',
};
assert.equal(
  publicRepos([
    valid,
    { ...valid, private: true },
    { ...valid, visibility: 'private' },
    { ...valid, name: '../escape' },
  ]).length,
  1,
);
console.log(
  'Verified sitemap for',
  indexable.length,
  'canonical pages and',
  repos.length,
  'public repositories.',
);

const tagline = 'India’s first plug and play hybrid AI agent with remote GPU';
for (const f of ['index.html', 'tuxnest/index.html']) {
  const $ = load(await fs.readFile(path.join(root, f), 'utf8'));
  assert($('main').text().replace(/\s+/g, ' ').includes(tagline), f);
  for (const attr of ['name=description', 'property="og:description"', 'name="twitter:description"']) {
    assert(
      $('meta[' + attr + ']')
        .attr('content')
        .includes(tagline),
      attr,
    );
  }
}
const journey = load(await fs.readFile(path.join(root, 'journey/index.html'), 'utf8'));
assert.equal(journey('.chapter').length, 3);
assert.equal(journey('.chapter article').length, 18);
assert.equal(journey('#third-year a[href="/work/tuxnest-websites/"]').length, 1);
assert(journey('#first-year').text().includes('September 2024'));
assert(journey('#second-year').text().includes('ClinchWorks'));
assert(journey('#third-year').text().includes('TuxNest'));
console.log('Verified founder tagline, social descriptions and B.Tech timeline.');
