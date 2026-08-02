/**
 * Convert notes from original-blog (colorblog) into the Blue Engraving Archive schema.
 * Usage: node scripts/convert-notes.mjs
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import matter from 'gray-matter';

const SRC = resolve(import.meta.dirname, '../../original-blog/colorblog/src/content/notes');
const DST = resolve(import.meta.dirname, '../src/content/notes');

// filename -> target category (falls back to mapping below for notes without `category`)
const CATEGORY_OVERRIDES = {
  '2023-10-27-invitation-letter-zhu-qingshi-quantum-consciousness.md': 'Essay',
  '2023-11-15-bci-depression-treatment-ethics.md': 'Essay',
  '2024-06-04-ion-memristor-reservoir-computing-notes.md': 'Research',
  '2024-06-04-ionic-memristor-reservoir-computing-review.md': 'Research',
  '2024-11-19-dual-blood-input-function-dynamic-pet.md': 'Research',
  '2025-06-01-crizotinib-precision-targeted-drug-development.md': 'Research',
  '2025-06-01-group13-esports-wrist-biomechanics-proposal.md': 'Research',
  '2025-10-10-riboflavin-synthase.md': 'Research',
  '2025-11-27-mu-opioid-receptor.md': 'Research',
  '2025-05-23-popmart-industrial-culture.md': 'Essay',
  '2025-05-23-hello-world.md': 'Note',
  '2025-05-23-shanwei.md': 'Note',
  '2025-05-23-test-hk.md': 'Note',
  '2026-06-02-altitude-sickness-medication-memo.md': 'Note',
};

// filename -> draft
const DRAFTS = new Set([
  '2025-05-23-hello-world.md',
  '2025-05-23-test-hk.md',
  '2025-05-23-shanwei.md',
]);

const SRC_CATEGORY_MAP = {
  food: 'Food',
  travel: 'Travel',
  cooking: 'Cooking',
  essay: 'Essay',
  research: 'Research',
  note: 'Note',
};

function estimateMinutes(body) {
  const cjk = (body.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latin = (body.match(/[a-zA-Z]{2,}/g) ?? []).length;
  // ~380 CJK chars/min, ~220 latin words/min
  const mins = Math.ceil(cjk / 380 + latin / 220);
  return Math.min(60, Math.max(2, mins));
}

function extractReferences(body) {
  const m = body.match(/^##\s*参考文献\s*\n([\s\S]*)$/m);
  if (!m) return [];
  const refs = [];
  for (const line of m[1].split('\n')) {
    const t = line.trim();
    if (!/^(?:\d+[\.\)、]|\-|\*)\s*/.test(t) || t.length < 8) continue;
    const cleaned = t.replace(/^(?:\d+[\.\)、]|\-|\*)\s*/, '').trim();
    const url = cleaned.match(/https?:\/\/\S+/)?.[0] ?? '';
    const label = cleaned
      .replace(/https?:\/\/\S+/, '')
      .replace(/[\[\]'"]/g, '')
      .trim()
      .replace(/\s+/g, ' ');
    if (!label && !url) continue;
    refs.push({ label: label || url, ...(url ? { href: url } : {}) });
  }
  return refs.slice(0, 12);
}

function buildFrontmatter(data) {
  const out = ['---'];

  const push = (k, v) => {
    if (v === undefined || v === null) return;
    if (Array.isArray(v)) {
      if (v.length === 0) return;
      out.push(`${k}:`);
      for (const item of v) {
        out.push(`  - ${typeof item === 'object' ? JSON.stringify(item) : JSON.stringify(item)}`);
      }
    } else if (typeof v === 'boolean') {
      out.push(`${k}: ${v}`);
    } else {
      out.push(`${k}: ${JSON.stringify(v)}`);
    }
  };

  push('title', data.title);
  push('date', data.date);
  push('updated', data.updated);
  push('category', data.category);
  push('series', data.series);
  push('summary', data.summary);
  push('minutes', data.minutes);
  push('tags', data.tags);
  push('plate', data.plate);
  if (data.draft) push('draft', true);
  push('references', data.references);
  push('revisions', data.revisions);

  out.push('---');
  return out.join('\n');
}

mkdirSync(DST, { recursive: true });
const files = readdirSync(SRC).filter((f) => f.endsWith('.md'));
let converted = 0;
const skipped = [];

function fallbackSummary(content) {
  const clean = content
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`~_|-]{2,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return clean.slice(0, 120) + '…';
}

for (const file of files) {
  const raw = readFileSync(join(SRC, file), 'utf8');
  const { data, content } = matter(raw);

  const srcCategory = data.category;
  const category = CATEGORY_OVERRIDES[file] ?? SRC_CATEGORY_MAP[srcCategory] ?? 'Note';

  const refs = extractReferences(content);
  const fm = buildFrontmatter({
    title: data.title ?? file,
    date: data.date ?? '2020-01-01',
    category,
    summary: data.description ?? fallbackSummary(content),
    minutes: estimateMinutes(content),
    tags: Array.isArray(data.tags) ? data.tags.filter(Boolean) : [],
    plate: data.image ?? undefined,
    draft: DRAFTS.has(file),
    references: refs,
    revisions: [],
    updated: data.updated ?? undefined,
    series: undefined,
  });

  writeFileSync(join(DST, file), `${fm}\n\n${content.trim()}\n`);
  converted++;
}

console.log(`Converted ${converted} notes -> ${DST}`);
if (skipped.length) console.log('Skipped:', skipped.join(', '));
