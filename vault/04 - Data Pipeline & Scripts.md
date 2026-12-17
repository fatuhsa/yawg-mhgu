---
title: Data Pipeline & Scripts
tags:
  - architecture
  - data
  - scripts
  - yawg
aliases:
  - Data Pipeline
  - Scripts
---

# 04 — Data Pipeline & Scripts

Up: [[vault/00 - Home|Vault Home]] · Prev: [[vault/03 - i18n & Translation Workflow|i18n & Translation Workflow]]

---

## Source Data (`data/`)

### `data/yawg-manifest.json`
Verified metadata index for all 15 source guides from `https://github.com/Awesomeosity/YAWGs`:
- Records `slug`, `title`, `format` (`pdf` or `docx`), `rawFile`, `textFile`, `pages`, `lines`, `chars`, `stylesCovered`, and `sectionsFound`.
- Consumed directly by `src/components/CreditsPage.astro` to render the **All 15 Source Guides** table.

### `data/yawg-raw/` (Ignored in Obsidian Explorer)
Contains the original 14 PDFs (`Yet Another Weapon Guide - <Weapon>.pdf`) and 1 DOCX (`Yet Another _Weapon_ Guide - Ket.docx`). Excluded from Obsidian indexing via `.obsidian/app.json` `userIgnoreFilters` to keep search fast.

### `data/yawg-text/`
Contains the 15 extracted `.txt` files (`Bow.txt`, `CB.txt`, `DB.txt`, `GL.txt`, `GS.txt`, `HBG.txt`, `HH.txt`, `Hammer.txt`, `IG.txt`, `Ket.txt`, `LBG.txt`, `LS.txt`, `Lance.txt`, `SA.txt`, `SnS.txt`) used as the canonical plain-text verification reference.

---

## Static Assets (`public/`)

- `public/icons/weapons/<slug>.png` — 15 vanilla weapon & Palico icons sourced from **Gathering Hall Studios — MHGenDatabase** (MIT License, original IP © Capcom), plus Frontier icons `ms.png` and `tonfa.png` from Monster Hunter Wiki (Fandom).
- `public/favicon.svg` & `public/favicon.ico` — Custom YAWG MHGU crossed-swords crest.
- `public/og-image.jpg` — Social share preview card referenced by `DocsLayout.astro`.
- `public/robots.txt` — Search engine crawler rules.

---

## Search Indexes (`src/data/`)

- `src/data/search-index.json` (English)
- `src/data/search-index-id.json` (Indonesian)
- `src/data/search-index-es.json` (Spanish)

Each index contains precomputed `SearchEntry` items (`id`, `weapon`, `abbr`, `weaponSlug`, `category`, `section`, `sectionLabel`, `href`, `headings`, `snippet`) loaded by `DocsLayout.astro` and passed to `SearchModal`.

---

## Quality Check Script (`scripts/check-copy.mjs`)

Run with:
```bash
bun run check:copy
```

Walks all `.md` files in `src/content/guides/` and checks for:
1. **`[gdoc-disclaimer]`** — Leftover Google Docs disclaimers (`request edit access`, `Awesomeosity#2516`).
2. **`[odd-bold]`** — Unclosed `**` bold markers on a line.
3. **`[punct-join]`** *(EN only)* — Missing space after `.` / `!` / `?` before a capitalized word (ignoring known abbreviations like `Lv`, `Ex`, `Sp`, `vs`, `etc`).
4. **`[camel-join]`** *(EN only)* — PDF extraction word-merge typos matching `[a-z][A-Z]` (ignoring `KEEP_CAMEL` allowlist such as `SnS`, `BuJaBu`, `TrueShot`, `GuardPoint`, `CritDraw`, `CritBoost`).

---

## Community Mods

- **MHGURecomp-Magnet-Spike (`403JT`, `v0.4.3`):** Adds **Magnet Spike** (`ms`, order `16`) and **Tonfa** (`tonfa`, order `17`) as full Blademaster guides (`isMod: true`) across `en`/`id`/`es` with `Community Mod` badges on Home, Sidebar, Article Header, Search, and Credits.
- **MHGU-Wilds-Long-Sword (`zeta233`):** Documented as an additional tab inside [[src/content/guides/en/ls/styles|Long Sword — Styles]] (and `id`/`es` equivalents), flagged with `(Community Mod)` in its `###` heading so `StyleTabs` displays a mod badge.
