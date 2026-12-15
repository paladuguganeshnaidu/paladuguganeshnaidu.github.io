import { login } from './profile.js';

export function publicRepos(rows) {
  return rows
    .filter(
      (r) =>
        r.private === false &&
        r.visibility === 'public' &&
        r.owner?.login === login &&
        /^[a-z0-9_.-]+$/i.test(r.name) &&
        Number.isFinite(Date.parse(r.pushed_at)),
    )
    .map(({ name, language, pushed_at }) => ({ name, language: language || '—', pushed: pushed_at }))
    .sort((a, b) => b.pushed.localeCompare(a.pushed));
}

export async function fetchRepos() {
  const repos = [];
  let page = 1;
  while (true) {
    const response = await fetch(
      'https://api.github.com/users/' + login + '/repos?per_page=100&page=' + page,
      { credentials: 'omit', signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) throw Error('GitHub HTTP ' + response.status);
    const rows = await response.json();
    repos.push(...publicRepos(rows));
    if (rows.length < 100) break;
    page++;
  }
  return repos.sort((a, b) => b.pushed.localeCompare(a.pushed));
}

export const displayDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
