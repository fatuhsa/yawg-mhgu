---
title: i18n & Translation Workflow
tags:
  - architecture
  - i18n
  - translation
  - yawg
aliases:
  - i18n
  - Translations
---

# 03 — i18n & Translation Workflow

Up: [[vault/00 - Home|Vault Home]] · Prev: [[vault/02 - Components & Astro Islands|Components & Astro Islands]] · Next: [[vault/04 - Data Pipeline & Scripts|Data Pipeline & Scripts]]

Reference source: [[CONTRIBUTING|CONTRIBUTING.md]] and `src/lib/i18n.ts`.

---

## Supported Locales

| Code | Label | Native Name | OG Locale | URL Prefix | Search Index |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `en` | `EN` | English | `en_US` | `/` (default, unprefixed) | `src/data/search-index.json` |
| `id` | `ID` | Bahasa Indonesia | `id_ID` | `/id` | `src/data/search-index-id.json` |
| `es` | `ES` | Español | `es_ES` | `/es` | `src/data/search-index-es.json` |

### `src/lib/i18n.ts` Helpers
- `localePath(locale, path)` — Prepends `/${locale}` for non-`en` locales.
- `stripLocalePrefix(pathname)` — Removes `/id` or `/es` prefix to normalize routes.
- `switchLocaleHref(pathname, target)` — Preserves the current weapon/section path when switching languages.
- `UI_STRINGS` — Full dictionary of localized UI labels (`searchPlaceholder`, `shortSectionLabels`, `creditsTitle`, `heroTitle`, etc.).

---

## Adding a New Language

Per [[CONTRIBUTING|CONTRIBUTING.md]], registering a new `<locale>` requires:
1. `src/content.config.ts` → add `<locale>` to `locale: z.enum(['en', 'id', 'es', '<locale>'])`
2. `astro.config.mjs` → add `<locale>` to `i18n.locales` and `sitemap({ i18n: { locales: ... } })`
3. `src/lib/i18n.ts` → add `<locale>` to `Locale`, `LOCALES`, `UI_STRINGS`, and `stripLocalePrefix()`
4. `src/layouts/DocsLayout.astro` + `src/pages/[lang]/` → wire the new search index and static paths
5. Mirror all 60 files from `src/content/guides/en/` into `src/content/guides/<locale>/`

---

## Frontmatter Localization Rules

### Keep Identical to `en/`
`docTitle`, `weapon`, `weaponSlug`, `abbr`, `category`, `weaponOrder`, `section`, `sectionOrder`, `pages`, `styles`, `sourceRepo`.

### Localize Only These Fields
- `locale`: ISO code (`"id"`, `"es"`, etc.)
- `sectionLabel`:

| `section` | `en` | `id` | `es` |
| :--- | :--- | :--- | :--- |
| `overview` | `Overview` | `Ringkasan` | `Resumen` |
| `styles` (Hunter) | `Styles & Controls` | `Style & Kontrol` | `Estilos y Controles` |
| `styles` (Prowler/`ket`) | `Fortes & Controls` | `Forte & Kontrol` | `Fortes y Controles` |
| `arts` (Hunter) | `Hunter Arts` | `Hunter Arts` | `Hunter Arts` |
| `arts` (Prowler/`ket`) | `Support & Skills` | `Support & Skill` | `Support y Skills` |
| `builds` | `Weapons & Builds` | `Senjata & Build` | `Armas y Builds` |

- `title`: `"<weapon> — <sectionLabel>"` (keep `<weapon>` in English)
- `summary`: Short 1–2 sentence localized summary without unescaped `"` inside double-quoted YAML strings.

---

## Structural Parity & Terminology Rules

- Keep the exact same count of `##` and `###` headings as `en/`.
- Keep `###` headings in `styles.md` and `arts.md` in English (`StyleTabs` parses `###` style names directly).
- Keep all MHGU in-game terms untranslated — see [[vault/12 - MHGU Terminology Glossary|MHGU Terminology Glossary]].
- Run `bun run check:copy` and `bun run build` before committing changes.
