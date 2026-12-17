---
title: Project Architecture
tags:
  - architecture
  - astro
  - yawg
aliases:
  - Architecture
---

# 01 — Project Architecture

Up: [[vault/00 - Home|Vault Home]] · Next: [[vault/02 - Components & Astro Islands|Components & Astro Islands]]

## Tech Stack

- **Static Site Generator:** Astro `^7.5.2` with `site: 'https://yawg-mhgu.vercel.app'` (`astro.config.mjs`).
- **Integrations:** `@astrojs/react` (`^7.1.10`) and `@astrojs/sitemap` (`^3.7.8`) with `i18n` `hreflang` alternates.
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` `^4.3.5`) + `@tailwindcss/typography` (`^0.5.20`) configured in `src/styles/global.css`.
- **UI Primitives:** `shadcn/ui`-style components in `src/components/ui/` built over `@radix-ui/react-dialog`, `@radix-ui/react-tabs`, `class-variance-authority`, `clsx`, `tailwind-merge`, and `lucide-react`.
- **Telemetry & Hosting:** `@vercel/analytics/astro`, `@vercel/speed-insights/astro`, deployed statically to Vercel (`vercel.json`).
- **TypeScript Path Alias:** `@/*` maps to `src/*` (`tsconfig.json`, extending `astro/tsconfigs/strict`).

---

## Content & Rendering Pipeline

```mermaid
flowchart LR
    RAW["data/yawg-raw/<br/>14 PDFs + Ket.docx"] --> TXT["data/yawg-text/<br/>15 .txt extracts"]
    TXT --> MD["src/content/guides/{en,id,es}/<br/>180 .md files"]
    MD --> CC["src/content.config.ts<br/>Zod Schema Validation"]
    CC --> LIB["src/lib/guides.ts<br/>getOrderedGuides & HTML processors"]
    LIB --> LAYOUT["DocsLayout.astro +<br/>GuideArticle.astro"]
    LAYOUT --> ISLANDS["React Islands<br/>StyleTabs, SearchModal, TocSpy, MobileNav, ThemeToggle"]
```

---

## Content Collections Schema (`src/content.config.ts`)

The `guides` collection uses Astro's `glob({ pattern: '**/*.md', base: './src/content/guides' })` loader and validates frontmatter with Zod:

| Field | Type | Notes |
| :--- | :--- | :--- |
| `title` | `string` | `"<weapon> — <sectionLabel>"` |
| `docTitle` | `string` | Original guide title (e.g., `"Yet Another Weapon Guide - Great Sword"`) |
| `weapon` | `string` | Display name (e.g., `"Great Sword"`, `"Prowler (Ket)"`) |
| `weaponSlug` | `string` | Lowercase slug (`gs`, `ls`, `sns`, `db`, `hammer`, `hh`, `lance`, `gl`, `sa`, `cb`, `ig`, `lbg`, `hbg`, `bow`, `ket`) |
| `abbr` | `string` | Short badge label (`GS`, `SnS`, `Ket`, etc.) |
| `category` | `enum` | `'Blademaster' | 'Gunner' | 'Prowler'` |
| `weaponOrder` | `number` | `1` to `15` |
| `section` | `enum` | `'overview' | 'styles' | 'arts' | 'builds'` |
| `sectionLabel` | `string` | Localized tab label |
| `sectionOrder` | `number` | `1` to `4` |
| `locale` | `enum` | `'en' | 'id' | 'es'` |
| `pages` | `number` | Page count from source PDF (`0` for `ket`) |
| `summary` | `string` | 1–2 sentence localized summary |
| `styles` | `string[]` | Hunting Styles or Prowler Fortes |
| `sourceRepo` | `string (url)` | `https://github.com/Awesomeosity/YAWGs` or mod repository URL |
| `isMod` | `boolean (optional)` | `true` for Community Mod weapons (`ms`, `tonfa`), defaults to `false` |

---

## Routing Structure (`src/pages/`)

English (`en`) is the `defaultLocale` with `prefixDefaultLocale: false` in `astro.config.mjs`. Localized routes (`id`, `es`) mirror the root routes under `src/pages/[lang]/`:

| Route Pattern | Source File | Description |
| :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | English home (`HomePage.astro`) |
| `/[lang]` | `src/pages/[lang]/index.astro` | `/id` and `/es` home |
| `/credits` | `src/pages/credits.astro` | English credits & 15 source docs |
| `/[lang]/credits` | `src/pages/[lang]/credits.astro` | `/id/credits` and `/es/credits` |
| `/guides/[weapon]` | `src/pages/guides/[weapon]/index.astro` | Weapon `overview` section |
| `/[lang]/guides/[weapon]` | `src/pages/[lang]/guides/[weapon]/index.astro` | Localized `overview` section |
| `/guides/[weapon]/[section]` | `src/pages/guides/[weapon]/[section].astro` | `styles`, `arts`, `builds` sub-pages |
| `/[lang]/guides/[weapon]/[section]` | `src/pages/[lang]/guides/[weapon]/[section].astro` | Localized sub-pages |
| `/404` | `src/pages/404.astro` | Static 404 page (`noindex={true}`) |

---

## HTML Post-Processing (`src/lib/guides.ts`)

Before rendering guide HTML into `GuideArticle.astro`, `processGuideHtml(html, section)` runs:

1. **`wrapTablesHtml(html)`** — Wraps `<table>` elements in `<div class="yawg-table-wrap">` for responsive horizontal scrolling.
2. **`annotateSwitchButtonsHtml(html, section)`** — Converts Nintendo Switch button inputs (`X`, `A`, `B`, `Y`, `L`, `R`, `ZL`, `ZR`, `LT`, `R3`) into styled `<kbd class="ns-btn ...">` badges. Skipped on `section === 'builds'` so armor ranks (`Rathalos X`, `Esurient R`) and skill levels (`Attack Up (L)`) are never misparsed.
3. **`structureStyleMovesHtml(html)`** *(only on `styles` pages)* — Extracts leading Hunter Art slots / SP Art metadata into `.ns-meta-bar` chips and transforms move-list `<ul>` items into structured `.ns-move-row` rows with `.ns-stat` damage/KO/Exhaust chips.
4. **`splitStylesHtml(html)`** — Splits `styles` HTML on `<h3 id="...">` headings into `introHtml` + `StyleSection[]` for [[vault/02 - Components & Astro Islands#StyleTabs|StyleTabs]].

---

## Deployment & Caching (`vercel.json`)

- **Build command:** `bun run build` → outputs to `dist/` with `cleanUrls: true`.
- **Immutable assets:** `/_astro/(.*)` served with `Cache-Control: public, max-age=31536000, immutable`.
- **Security headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`.
