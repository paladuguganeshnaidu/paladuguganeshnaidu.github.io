import { writeFile } from 'node:fs/promises';
import { fetchRepos } from '../src/data/github.js';
const repos = await fetchRepos();
if (!repos.length) throw Error('Empty response. Keeping saved repository list.');
await writeFile(new URL('../src/data/repos.json', import.meta.url), JSON.stringify(repos, null, 2) + '\n');
console.log('Saved', repos.length, 'public repositories.');
