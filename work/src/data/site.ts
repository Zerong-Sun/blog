export const site = {
  name: 'Zerong Sun',
  nameZh: '孙泽荣',
  title: 'Zerong Sun',
  description:
    'Biomedical engineer and co-founder of Bigo (比构生物) — computational protein design, neuro-inspired materials, and design infrastructure for programmable biological materials.',
  role: 'Biomedical Engineering · Protein Design · Co-founder, Bigo',
  method: 'Research, writing, and building across science and technology.',
  url: 'https://example.org',
  email: 'Zero.de.sun@outlook.com',
  location: 'Shenzhen, China',
  colophon: 'Built with patience, revised in public.',
} as const;

export const company = {
  name: 'Bigo',
  nameZh: '比构生物',
  tagline: 'Design infrastructure for programmable biological materials',
  url: 'https://bigo.bio',
  email: 'contact@bigo.bio',
  positioning:
    'Bigo connects sequence, structure, assembly/interface, function, and experimental validation — making proteins programmable units for medicine, detection, manufacturing, and new materials.',
} as const;

/** Base path for this work site (deployed under /work/ alongside the personal site). */
export const base = import.meta.env.BASE_URL;

export const nav = [
  { href: `${base}`, label: 'Home' },
  { href: `${base}ventures/`, label: 'Ventures' },
  { href: `${base}about/`, label: 'About' },
  { href: 'https://bigo.bio', label: 'Bigo', external: true },
] as const;

/** Link back to the personal site (colorblog), served at the site root. */
export const personalSite = { label: 'Personal', href: '/' } as const;

export const socials = [
  { label: 'Bigo.bio', href: 'https://bigo.bio' },
  { label: 'Email', href: 'mailto:Zero.de.sun@outlook.com' },
  { label: 'GitHub', href: 'https://github.com/zerong-sun' },
  { label: 'Xiaohongshu', href: 'https://www.xiaohongshu.com/user/profile/62b04442000000001b02a320' },
] as const;

export const researchTags = [
  'de novo protein design',
  'computational biology',
  'neuro-inspired materials',
  'synthetic biology',
] as const;

export const ventureTags = [
  'programmable biomaterials',
  'protein design',
  'structure & interface',
  'design-to-validation',
] as const;

export const now = [
  {
    date: '2026 — now',
    text: 'Co-founder & CEO of Bigo — building the design infrastructure for programmable biological materials.',
  },
  {
    date: '2025 — 2026',
    text: 'Protein design research across SUSTech and Johns Hopkins (RFdiffusion, ProteinMPNN, AlphaFold, Rosetta).',
  },
  {
    date: '2026',
    text: 'Bigo closed early technical validation: BP326, RibH, and CD3 binder design through BLI-confirmed binding.',
  },
] as const;

export const timeline = [
  {
    period: '2026 — now',
    kind: 'Company',
    text: 'Co-founded Bigo (比构生物) — programmable biomaterials design infrastructure.',
  },
  {
    period: '2022 — 2026',
    kind: 'Education',
    text: 'B.S. Biomedical Engineering, SUSTech (GPA 3.92/4.0, rank 5/68).',
  },
  {
    period: '2024',
    kind: 'Education',
    text: 'UC Berkeley BISP exchange semester, GPA 4.0.',
  },
  {
    period: '2024 — now',
    kind: 'Research',
    text: 'Programmable biomaterials design — computational protein and RNA scaffold design.',
  },
  {
    period: '2025',
    kind: 'Research',
    text: 'Lin Lab, Johns Hopkins — protein crystal systems, RFdiffusion, Rosetta.',
  },
  {
    period: '2023 — 2024',
    kind: 'Research',
    text: 'Neuro-inspired materials & devices — ionic memristor reservoir computing.',
  },
] as const;

export const questions = [
  'How do we make de novo protein design reliable enough to guide the wet lab?',
  'What can neuro-inspired materials teach us about computation and memory?',
  'How do we turn research workflows into legible, reproducible, industrial infrastructure?',
] as const;

export const workingModes = [
  'independent research',
  'interdisciplinary collaboration',
  'prototype building',
  'long-form writing',
  'venture building',
] as const;

export const toolsAndMethods = [
  'python',
  'RFdiffusion / ProteinMPNN',
  'AlphaFold / Rosetta',
  'protein & RNA scaffold design',
  'BLI binding assays',
  'memristor devices',
] as const;
