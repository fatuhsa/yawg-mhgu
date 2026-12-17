---
title: Components & Astro Islands
tags:
  - architecture
  - components
  - islands
  - yawg
aliases:
  - Astro Islands
  - Components
---

# 02 — Components & Astro Islands

Up: [[vault/00 - Home|Vault Home]] · Prev: [[vault/01 - Project Architecture|Project Architecture]] · Next: [[vault/03 - i18n & Translation Workflow|i18n & Translation Workflow]]

YAWG MHGU uses an **Astro Islands** architecture: static Markdown prose ships with zero client JavaScript, while interactive UI widgets hydrate selectively.

---

## Core Layouts & Astro Components

### `DocsLayout.astro` (`src/layouts/DocsLayout.astro`)
The 3-column documentation shell used across all pages:
- **SEO & Metadata:** Canonical URLs, `hreflang` alternates (`en`, `id`, `es`, `x-default`), Open Graph (`og-image.jpg`), Twitter Cards, and `<script type="application/ld+json">` for JSON-LD structured data.
- **Theme Bootstrapping:** Inline `<script is:inline>` reads `localStorage.getItem('yawg-theme')` before paint (defaults to `.dark`).
- **Header:** Sticky `h-14` top bar containing `MobileNav`, brand link, `SearchModal`, desktop language switcher (`EN` / `ID` / `ES`), and `ThemeToggle`.
- **Left Sidebar (`lg:block`):** Sticky `260px` navigation grouped by `Blademaster`, `Gunner`, and `Prowler` via `buildSidebarGroups()`.
- **Main Content:** Centered `max-w-3xl` slot.
- **Right TOC (`xl:block`):** Sticky `230px` aside hosting `TocSpy`.
- **Telemetry:** Includes `<Analytics />` and `<SpeedInsights />`.

### `GuideArticle.astro` (`src/components/GuideArticle.astro`)
Renders a weapon guide section:
- Breadcrumb (`All Weapons / <Weapon>`) + `TechArticle` and `BreadcrumbList` JSON-LD.
- Header with `<WeaponIcon>` (`eager={true}`), `<h1>` weapon name, and category `Badge`.
- **Level 1 Page Navigation:** Sticky underline tabs (`Overview`, `Styles`, `Arts`, `Builds`) with horizontal auto-centering script (`scrollIntoView`).
- **Mobile Jump-to-Section:** Collapsible `<details>` summary (`xl:hidden`) when non-styles pages have `> 2` headings.
- **Body Rendering:** Uses `<StyleTabs>` on `section === 'styles'` when `###` style sections exist; otherwise renders processed HTML via `<article class="prose ... yawg-prose">`.
- **Pagination:** Previous / Next cards across the ordered guide list.

### `HomePage.astro` (`src/components/HomePage.astro`)
- Hero section with search trigger button (`data-open-search` dispatching `yawg:open-search` custom event).
- Categorized weapon grid (`Blademaster` 11, `Gunner` 3, `Prowler` 1) with `<WeaponIcon>` and localized summaries.

### `CreditsPage.astro` (`src/components/CreditsPage.astro`)
- Attributes `fatuhsa/yawg-mhgu`, **Awesomeosity** (`Awesomeosity/YAWGs` & YADC calculator), **Gathering Hall Studios** (`MHGenDatabase` icons, MIT / © Capcom), and **zeta233** (`MHGU-Wilds-Long-Sword` community mod).
- Renders all 15 source documents from `data/yawg-manifest.json` with direct links to read or inspect the original GitHub blob.

### `WeaponIcon.astro` (`src/components/WeaponIcon.astro`)
- Renders `/icons/weapons/${weaponSlug}.png` (`28×28`, lazy by default or eager when `eager={true}`).

---

## Hydrated React Islands (`src/components/islands/`)

| Island Component | Hydration Directive | Where Mounted | Purpose |
| :--- | :--- | :--- | :--- |
| `SearchModal.tsx` | `client:idle` | `DocsLayout.astro` | Instant `⌘K` / `/` search dialog over localized `search-index*.json` (`60` entries per locale) |
| `StyleTabs.tsx` | `client:visible` | `GuideArticle.astro` | Radix Tabs switcher + **Show all styles** / **Single style** toggle + URL hash sync |
| `TocSpy.tsx` | `client:idle` | `DocsLayout.astro` | `IntersectionObserver` scroll-spy highlighting active `h2`/`h3` headings |
| `MobileNav.tsx` | `client:media="(max-width: 1024px)"` | `DocsLayout.astro` | Slide-over Radix Dialog drawer for mobile navigation & language switching |
| `ThemeToggle.tsx` | `client:idle` | `DocsLayout.astro` | Dark/light mode toggle persisted in `localStorage` (`yawg-theme`) |

### `StyleTabs` Details
- Parses `StyleSection[]` produced by `splitStylesHtml()` in `src/lib/guides.ts`.
- Automatically flags `isMod: true` when an `<h3>` heading contains `(Community Mod)` (used for the [[vault/weapons/ls|Long Sword]] Wilds LS Mod tab).
- Syncs active tab with `window.location.hash` on load and `hashchange` events.

---

## UI Primitives & Styling

- **`src/components/ui/`:** `badge.tsx`, `button.tsx`, `card.tsx`, `dialog.tsx`, `input.tsx`, `separator.tsx`, `tabs.tsx`.
- **`src/lib/utils.ts`:** Exports `cn(...inputs)` combining `clsx` and `tailwind-merge`.
- **`src/styles/global.css`:** Defines OKLCH color tokens (`:root` light mode and `.dark` dark mode), `--editorial-*` semantic tokens, `.yawg-prose` typography rules, `.ns-btn*` Switch button badges, `.ns-move-list` / `.ns-stat*` chips, and `.yawg-table-wrap`.
