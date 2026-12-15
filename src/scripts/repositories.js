import { fetchRepos, displayDate } from '../data/github.js';
import { github } from '../data/profile.js';

const section = document.querySelector('#repositories');
const list = section.querySelector('.repo-list');
const template = list.firstElementChild.cloneNode(true);
const source = section.querySelector('.source');
const input = section.querySelector('input');
function filter() {
  const term = input?.value.trim().toLowerCase() || '';
  let count = 0;
  for (const row of list.children) {
    const label = row.querySelector('strong').textContent + ' ' + row.querySelector('span').textContent;
    row.hidden = !label.toLowerCase().includes(term);
    if (!row.hidden) count++;
  }
  section.querySelector('.count').textContent = count;
  section.querySelector('[role=status]').hidden = count > 0;
}
if (input) {
  input.parentElement.hidden = false;
  input.addEventListener('input', filter);
}
let visible = false,
  pending = false,
  lastCheck = 0;
async function refresh() {
  if (!visible || document.hidden || pending || Date.now() - lastCheck < 295000) return;
  pending = true;
  lastCheck = Date.now();
  try {
    const repos = await fetchRepos();
    const rows = section.dataset.latest === 'true' ? repos.slice(0, 5) : repos;
    if (!rows.length) throw Error('Missing repositories');
    const active = list.contains(document.activeElement) ? document.activeElement.href : null;
    list.replaceChildren(
      ...rows.map((repo) => {
        const row = template.cloneNode(true);
        row.href = github + '/' + repo.name;
        row.querySelector('strong').textContent = repo.name;
        row.querySelector('span').textContent = repo.language;
        row.querySelector('time').textContent = displayDate(repo.pushed);
        row.querySelector('time').dateTime = repo.pushed;
        return row;
      }),
    );
    filter();
    if (active) [...list.children].find((row) => row.href === active)?.focus({ preventScroll: true });
    source.textContent =
      'Checked ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    source.classList.add('fresh');
  } catch {
    source.textContent = 'Last available GitHub data';
    source.classList.remove('fresh');
  } finally {
    pending = false;
  }
}
new IntersectionObserver(
  ([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  },
  { rootMargin: '250px' },
).observe(section);
document.addEventListener('visibilitychange', refresh);
setInterval(refresh, 60000);
