# Zerong Sun — Work Site

工作站点 (Blue Engraving Archive),展示 **Zerong Sun（孙泽荣）** 的研究经历与 **Bigo（比构生物）** 创业项目。

本目录是 `Zerong-Sun/blog` 仓库中的 `work/` 子站点,部署在 `/work/` 路径下(Astro `base: '/work'`),与个人站点(colorblog, 根目录)通过导航切换按钮互跳。

Styled as a blue engraving archive: restrained monochrome blue, etched hatching lines,
paper-manuscript textures, generous whitespace, and quiet animations.

## Stack

- [Astro 5](https://astro.build) — static site generation
- [Tailwind CSS 3](https://tailwindcss.com) — utility classes (preflight disabled)
- Fonts: Cormorant Garamond (display serif), IBM Plex Sans (UI/body), IBM Plex Mono (labels/code)
- CJK: Noto Serif SC / Noto Sans SC loaded from Google Fonts with subsetting

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # static build -> dist/
npm run preview  # preview the built site
```

## Structure

```
src/
  components/     Astro components (design, home, navigation, layout)
  content/        Content collection: ventures
  data/           site.ts — profile, company (Bigo), nav, socials, now entries
  layouts/        BaseLayout
  lib/            helper modules (formatting, reveal)
  pages/          index, about, ventures/[slug], 404
  styles/         tokens, typography, textures, animations
public/           favicon, static assets, cv/
content-archive/  Archived personal blog notes (not published)
```

## Content

- **Ventures** live in `src/content/ventures/` with structured sections
  (problem, thesis, approach, progress, open questions, updates).
- **Bigo** — the company (bigo.bio) is surfaced in the nav, footer, home, and about pages.
- **CV** — a PDF at `public/cv/ZerongSun_Resume2026.pdf`, linked from the About page.
- Personal blog notes from the earlier `colorblog` migration are archived under
  `content-archive/notes-archive/` and are intentionally not published on this site.

## Deployment

Static output in `dist/`. To deploy:

```bash
npm run build
# copy dist/ contents to the web root of your server (e.g. /var/www/... or nginx root)
```

Update `site` in `astro.config.mjs` and `src/data/site.ts` with the real domain before
going live.

> Built with patience, revised in public.
