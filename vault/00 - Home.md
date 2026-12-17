---
title: YAWG MHGU — Vault Home
tags:
  - moc
  - home
  - yawg
aliases:
  - Home
  - Dashboard
status: active
---

# YAWG MHGU — Knowledge Vault

> [!info] About This Vault
> This Obsidian vault lives at the root of **YAWG MHGU Docs** (`yawg-mhgu`), combining **engineering documentation** for the Astro web application with a **structured knowledge map** over all 204 localized MHGU weapon guide Markdown files (`en`, `id`, `es`).

## Quick Navigation

### Engineering & Architecture
- [[vault/01 - Project Architecture|01 - Project Architecture]] — Tech stack, routing, content collections, HTML transform pipeline, and Vercel deployment.
- [[vault/02 - Components & Astro Islands|02 - Components & Astro Islands]] — Layouts, Astro components, hydrated React Islands, and UI primitives.
- [[vault/03 - i18n & Translation Workflow|03 - i18n & Translation Workflow]] — Multi-language routing (`en`, `id`, `es`), UI strings, frontmatter rules, and translation checklist.
- [[vault/04 - Data Pipeline & Scripts|04 - Data Pipeline & Scripts]] — Source PDFs/DOCX, `yawg-manifest.json`, search indexes, weapon icons, and `check-copy.mjs`.

### MHGU Content & Maps of Content
- [[vault/10 - Weapon Guides MOC|10 - Weapon Guides MOC]] — Index of all 15 weapons (Blademaster, Gunner, Prowler) and all 180 Markdown guides.
- [[vault/11 - Hunting Styles & Fortes|11 - Hunting Styles & Fortes]] — The 6 Hunting Styles (+ Wilds LS Mod) and 8 Prowler Fortes.
- [[vault/12 - MHGU Terminology Glossary|12 - MHGU Terminology Glossary]] — Do-Not-Translate in-game terms, mechanics, skills, and meta sets.
- [[vault/YAWG Knowledge Map.canvas|YAWG Knowledge Map (Canvas)]] — Visual overview of architecture, data flow, and weapon categories.

### Repository Root Documents
- [[README|README.md]] — Project overview, features, and Vercel setup.
- [[CONTRIBUTING|CONTRIBUTING.md]] — Branch workflow, YAML frontmatter rules, and translation guidelines.
- [[AGENTS|AGENTS.md]] — Local dev server (`astro dev --background`) and Astro documentation links.

---

## Project Snapshot

| Metric | Value | Source |
| :--- | :--- | :--- |
| Framework | Astro `^7.5.2` (`output: static`) | `package.json`, `astro.config.mjs` |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`, `@tailwindcss/typography`) | `src/styles/global.css` |
| Interactive Islands | React `^19.3.1` + Radix UI (`Dialog`, `Tabs`) | `src/components/islands/` |
| Locales | `en` (default, unprefixed), `id` (`/id`), `es` (`/es`) | `src/lib/i18n.ts` |
| Weapons | 17 total (13 Blademaster incl. 2 Community Mods, 3 Gunner, 1 Prowler) | `data/yawg-manifest.json`, `src/content/guides/` |
| Guide Files | 68 per locale × 3 locales = **204 Markdown files** | `src/content/guides/` |
| Production URL | `https://yawg-mhgu.vercel.app` | `astro.config.mjs` |

---

## Essential Commands

```bash
# Install dependencies
bun install

# Start background dev server (per AGENTS.md)
bun x astro dev --background
bun x astro dev status
bun x astro dev logs
bun x astro dev stop

# Run copy & formatting checks across all 180 guide files
bun run check:copy

# Build static production site to ./dist/
bun run build

# Preview production build
bun run preview
```

---

## Templates
- [[vault/templates/Project Note|Project Note Template]]
- [[vault/templates/Weapon Guide Section|Weapon Guide Section Template]]
- [[vault/templates/Dev Log|Dev Log Template]]
