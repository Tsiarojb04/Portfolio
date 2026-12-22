#!/usr/bin/env node
// Synchronise les dépôts publics GitHub avec les textes détaillés (overrides).
// Écrit src/data/projects.generated.json, consommé par js/main.js.
// Usage : node scripts/sync-github-projects.mjs
// Variables : GITHUB_TOKEN (facultatif, évite la limite de l'API), GITHUB_USER (défaut tsiarojb04).

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const USER = process.env.GITHUB_USER || 'tsiarojb04';
const TOKEN = process.env.GITHUB_TOKEN || '';
const OUT = resolve(ROOT, 'src/data/projects.generated.json');
const OVERRIDES = resolve(ROOT, 'src/data/projects.overrides.json');
const IGNORE_TOPIC = 'portfolio-ignore';

const api = async (url) => {
  const res = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': `${USER}-portfolio-sync`,
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} ${res.statusText} — ${url}`);
  return res.json();
};

const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
const pretty = (name) =>
  name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();

function stackOf(repo) {
  const bits = [repo.language, ...(repo.topics || [])].filter(Boolean);
  return [...new Set(bits)].join(', ');
}

// Texte généré pour un dépôt sans override : jamais de marqueur vide.
function generic(repo) {
  const title = pretty(repo.name);
  const descFr = clean(repo.description) || `${title} — projet de développement publié sur GitHub.`;
  const descEn = descFr;
  const stack = stackOf(repo) || 'Code source sur GitHub';
  const topics = (repo.topics || []).filter((t) => t !== IGNORE_TOPIC);
  const featFr = topics.length
    ? `Thèmes du dépôt : ${topics.join(', ')}.`
    : 'Fonctionnalités documentées dans le dépôt.';
  return {
    title: [title, title],
    stack,
    d: [descFr, descEn],
    a: [stack, stack],
    f: [featFr, topics.length ? `Repository topics: ${topics.join(', ')}.` : 'Features are documented in the repository.'],
    x: ['Défi et solutions décrits dans le dépôt et son historique de commits.', 'Challenge and solutions are described in the repository and its commit history.'],
    r: ['Développement du projet, du dépôt public au code source.', 'Project development, from the public repository to the source code.'],
  };
}

function links(repo) {
  const out = [{ t: ['Code source', 'Source code'], u: repo.html_url }];
  if (repo.homepage) out.push({ t: ['Démo', 'Live demo'], u: repo.homepage });
  return out;
}

async function main() {
  let overrides = {};
  try {
    overrides = JSON.parse(await readFile(OVERRIDES, 'utf8'));
  } catch (e) {
    console.warn(`Overrides illisibles (${e.message}), poursuite sans override.`);
  }
  delete overrides._readme;

  const byKey = new Map();
  for (const [key, value] of Object.entries(overrides)) {
    byKey.set(key.toLowerCase(), { key: key.toLowerCase(), value, aliases: (value.aliases || []).map((a) => a.toLowerCase()) });
  }
  const findOverride = (name) => {
    const n = name.toLowerCase();
    for (const entry of byKey.values()) {
      if (entry.key === n || entry.aliases.includes(n)) return entry;
    }
    return null;
  };

  const repos = await api(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`);
  const kept = repos.filter(
    (r) => !r.fork && !r.archived && !(r.topics || []).includes(IGNORE_TOPIC),
  );

  const projects = kept.map((repo) => {
    const match = findOverride(repo.name);
    const base = match ? match.value : generic(repo);
    const data = {
      repo: repo.name.toLowerCase(),
      name: repo.name,
      htmlUrl: repo.html_url,
      homepage: repo.homepage || '',
      stack: typeof base.stack === 'string' && base.stack ? base.stack : stackOf(repo),
      updatedAt: repo.pushed_at || repo.updated_at,
      c: base.c || 1,
      order: base.order ?? 99,
      t: base.title,
      d: base.d,
      a: base.a,
      f: base.f,
      x: base.x,
      r: base.r,
      l: links(repo),
    };
    return data;
  });

  projects.sort((a, b) => a.order - b.order || String(b.updatedAt).localeCompare(String(a.updatedAt)));

  const payload = {
    generatedAt: new Date().toISOString(),
    source: `https://api.github.com/users/${USER}/repos`,
    count: projects.length,
    projects,
  };

  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`${projects.length} dépôt(s) écrits dans src/data/projects.generated.json`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
