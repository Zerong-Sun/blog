#!/usr/bin/env node
/**
 * Static redirects for legacy root-site note slugs and /contact/.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const SITE = process.env.SITE_URL ?? 'http://localhost:4321';

/** @type {Record<string, string>} */
const NOTE_REDIRECTS = {
  'byd-cairo': '/notes/2025-05-23-byd-cairo/',
  'hello-world': '/notes/2025-05-23-hello-world/',
  'nepal-kathmandu-mbc': '/notes/2025-05-23-nepal-kathmandu-mbc/',
  'popmart-industrial-culture': '/notes/2025-05-23-popmart-industrial-culture/',
  'shantou-chi-chi-chi': '/notes/2025-05-23-shantou-chi-chi-chi/',
  'shanwei': '/notes/2025-05-23-shanwei/',
  'test-hk': '/notes/2025-05-23-test-hk/',
  'uzbekistan-tandir-kebab': '/notes/2025-10-07-uzbekistan-tandir-kebab/',
  'riboflavin-synthase': '/notes/2025-10-10-riboflavin-synthase/',
  'mu-opioid-receptor': '/notes/2025-11-27-mu-opioid-receptor/',
  'weaponized-interdependence-zh': '/notes/2025-12-11-weaponized-interdependence-zh/',
  'weaponized-interdependence-en': '/notes/2025-12-13-weaponized-interdependence-en/',
  'sham-tseng-yue-kee-roast-goose': '/notes/2026-01-10-sham-tseng-yue-kee-roast-goose/',
  'tanzania-kilimanjaro': '/notes/2026-03-06-tanzania-kilimanjaro/',
  'eu-china-trade-war': '/notes/2026-05-31-eu-china-trade-war/',
  'altitude-sickness-medication-memo': '/notes/2026-06-02-altitude-sickness-medication-memo/',
};

const HUB = '/notes/2026-12-20-agiwithsociety/';

/** @type {Record<string, string>} */
const RETIRED_NOTES = {
  '2026-12-19-after-losing-cognitive-advantage': HUB,
  '2026-12-19-my-seven-philosophical-positions': HUB,
  '2026-12-19-what-the-papers-still-must-prove': HUB,
  '2026-12-19-how-seven-positions-change-the-essays': HUB,
  '2026-12-19-why-algorithms-do-not-feel-pain': HUB,
};

/** @type {Record<string, string>} */
const CHAPTER_REDIRECTS = {
  '2026-12-19-agi-01-social-benefit-and-distribution': '/notes/2026-12-20-agiwithsociety-01/',
  '2026-12-19-agi-02-experience-and-voluntary-delegation': '/notes/2026-12-20-agiwithsociety-02/',
  '2026-12-19-agi-03-sentience-and-moral-concern': '/notes/2026-12-20-agiwithsociety-03/',
  '2026-12-19-agi-04-algorithms-pain-and-experience': '/notes/2026-12-20-agiwithsociety-04/',
  '2026-12-19-agi-05-consciousness-indicators': '/notes/2026-12-20-agiwithsociety-05/',
  '2026-12-19-agi-06-human-sovereignty': '/notes/2026-12-20-agiwithsociety-06/',
  '2026-12-19-agi-07-expert-judgment-and-public-orders': '/notes/2026-12-20-agiwithsociety-07/',
  '2026-12-19-agi-08-independent-judgment': '/notes/2026-12-20-agiwithsociety-08/',
  '2026-12-19-agi-09-human-review-and-deadlines': '/notes/2026-12-20-agiwithsociety-09/',
  '2026-12-19-agi-10-permanent-delegation-and-posterity': '/notes/2026-12-20-agiwithsociety-10/',
  '2026-12-19-agi-11-ai-learning-and-certification': '/notes/2026-12-20-agiwithsociety-11/',
  '2026-12-19-agi-12-public-goals-and-collective-choice': '/notes/2026-12-20-agiwithsociety-12/',
  '2026-12-19-agi-13-transfer-of-productive-capacity': '/notes/2026-12-20-agiwithsociety-13/',
  '2026-12-19-agi-14-standby-costs-of-expert-services': '/notes/2026-12-20-agiwithsociety-14/',
  '2026-12-19-agi-15-make-or-buy': '/notes/2026-12-20-agiwithsociety-15/',
  '2026-12-19-agi-16-sharing-equipment': '/notes/2026-12-20-agiwithsociety-16/',
  '2026-12-19-agi-17-small-firms-and-concentrated-services': '/notes/2026-12-20-agiwithsociety-17/',
  '2026-12-19-agi-18-shared-infrastructure-and-platform-power': '/notes/2026-12-20-agiwithsociety-18/',
  '2026-12-19-agi-19-control-of-productive-assets': '/notes/2026-12-20-agiwithsociety-19/',
  '2026-12-19-agi-20-household-purchasing-power': '/notes/2026-12-20-agiwithsociety-20/',
  '2026-12-19-agi-21-income-and-shared-ownership': '/notes/2026-12-20-agiwithsociety-21/',
  '2026-12-19-agi-22-timing-of-adoption': '/notes/2026-12-20-agiwithsociety-22/',
  '2026-12-19-agi-23-public-opinion-and-agenda-power': '/notes/2026-12-20-agiwithsociety-23/',
  '2026-12-19-agi-24-universities-and-long-term-promises': '/notes/2026-12-20-agiwithsociety-24/',
  '2026-12-19-agi-25-legal-personality-and-damages': '/notes/2026-12-20-agiwithsociety-25/',
  '2026-12-19-agi-26-copied-programs-and-debt': '/notes/2026-12-20-agiwithsociety-26/',
  '2026-12-19-agi-27-scope-of-public-delegation': '/notes/2026-12-20-agiwithsociety-27/',
  '2026-12-19-agi-28-local-rights-and-coordination': '/notes/2026-12-20-agiwithsociety-28/',
  '2026-12-19-agi-29-ai-agents-and-equal-votes': '/notes/2026-12-20-agiwithsociety-29/',
  '2026-12-19-agi-30-satisfaction-and-choice': '/notes/2026-12-20-agiwithsociety-30/',
  '2026-12-19-agi-31-hours-and-shared-time': '/notes/2026-12-20-agiwithsociety-31/',
  '2026-12-19-agi-32-when-everyone-can-propose': '/notes/2026-12-20-agiwithsociety-32/',
  '2026-12-19-agi-33-security-and-political-equality': '/notes/2026-12-20-agiwithsociety-33/',
  '2026-12-19-agi-34-labor-substitution-and-bargaining': '/notes/2026-12-20-agiwithsociety-34/',
  '2026-12-19-agi-35-correction-deadlines-and-budgets': '/notes/2026-12-20-agiwithsociety-35/',
  '2026-12-19-agi-36-measuring-social-progress': '/notes/2026-12-20-agiwithsociety-36/',
  '2026-12-19-agi-37-those-who-never-got-a-job': '/notes/2026-12-20-agiwithsociety-37/',
  '2026-12-19-agi-38-second-decision-after-delegation': '/notes/2026-12-20-agiwithsociety-38/',
  '2026-12-19-agi-39-eligibility-rules-and-need-records': '/notes/2026-12-20-agiwithsociety-39/',
  '2026-12-19-agi-40-scientific-taste-and-research-agenda': '/notes/2026-12-20-agiwithsociety-40/',
  '2026-12-19-agi-41-funding-the-second-route': '/notes/2026-12-20-agiwithsociety-41/',
  '2026-12-19-agi-42-unemployment-and-after-jobs': '/notes/2026-12-20-agiwithsociety-42/',
  '2026-12-19-agi-43-doing-the-work-oneself': '/notes/2026-12-20-agiwithsociety-43/',
  '2026-12-19-agi-44-freedom-to-return': '/notes/2026-12-20-agiwithsociety-44/',
  '2026-12-19-agi-45-who-still-bears-the-cost': '/notes/2026-12-20-agiwithsociety-45/',
};

/** @type {Record<string, string>} */
const PAGE_REDIRECTS = {
  contact: '/about/',
  'notes/category/food': '/notes/category/trips/',
  'notes/category/travel': '/notes/category/trips/',
  'en/notes/category/food': '/en/notes/category/trips/',
  'en/notes/category/travel': '/en/notes/category/trips/',
  'notes/tags/AGI': '/notes/tags/AGIwithSociety/',
  'en/notes/tags/AGI': '/en/notes/tags/AGIwithSociety/',
};

function writeRedirect(relativeDir, target) {
  const dir = path.join(PUBLIC, relativeDir);
  fs.mkdirSync(dir, { recursive: true });
  const canonical = `${SITE}${target}`;
  const html = `<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="utf-8">
  <meta http-equiv="refresh" content="0; url=${target}">
  <link rel="canonical" href="${canonical}">
  <title>Redirecting…</title>
</head>
<body>
  <p>页面已迁移，正在跳转到 <a href="${target}">${target}</a>。</p>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

for (const [slug, target] of Object.entries(NOTE_REDIRECTS)) {
  writeRedirect(path.join('notes', slug), target);
}

for (const [slug, target] of Object.entries(RETIRED_NOTES)) {
  writeRedirect(path.join('notes', slug), target);
  writeRedirect(path.join('en', 'notes', slug), target.replace('/notes/', '/en/notes/'));
}

for (const [slug, target] of Object.entries(CHAPTER_REDIRECTS)) {
  writeRedirect(path.join('notes', slug), target);
  writeRedirect(path.join('en', 'notes', slug), target.replace('/notes/', '/en/notes/'));
}

for (const [slug, target] of Object.entries(PAGE_REDIRECTS)) {
  writeRedirect(slug, target);
}

console.log(
  `Generated ${Object.keys(NOTE_REDIRECTS).length} note redirects, ${Object.keys(RETIRED_NOTES).length} retired note redirects, ${Object.keys(CHAPTER_REDIRECTS).length} chapter redirects and ${Object.keys(PAGE_REDIRECTS).length} page redirects.`,
);
