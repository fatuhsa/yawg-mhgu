# YAWG MHGU Docs

A fast, searchable, multi-page documentation site for **Yet Another Weapon Guide (YAWG)** in *Monster Hunter Generations Ultimate (MHGU)*, built with **Astro**, **Tailwind CSS v4**, **shadcn/ui** components, and selective **Astro Islands**.

- **Web Repository:** [github.com/fatuhsa/yawg-mhgu](https://github.com/fatuhsa/yawg-mhgu)
- **Original Guide Source:** [github.com/Awesomeosity/YAWGs](https://github.com/Awesomeosity/YAWGs) (by **Awesomeosity**)

---

## Features

- **Multi-Language Support (`EN` · `ID` · `ES` — 187 Static Pages):**
  - Complete translations for **English** (`/`), **Bahasa Indonesia** (`/id`), and **Español** (`/es`), with all MHGU in-game terms, weapon names, Hunting Styles, Hunter Arts, skills, moves, and monster names preserved accurately.
  - Mobile-first language switcher in the header and slide-over mobile drawer.
- **60 Structured Weapon Guides per Language (15 Weapons × 4 Sub-pages):**
  - **Blademaster (11):** Great Sword, Long Sword, Sword and Shield, Dual Blades, Hammer, Hunting Horn, Lance, Gunlance, Switch Axe, Charge Blade, Insect Glaive
  - **Gunner (3):** Light Bowgun, Heavy Bowgun, Bow
  - **Prowler (1):** Prowler (*Ket*)
  - Each weapon is split into **Overview** (`/guides/<weapon>`), **Styles & Controls** (`/guides/<weapon>/styles`), **Hunter Arts / Support & Skills** (`/guides/<weapon>/arts`), and **Weapons & Builds** (`/guides/<weapon>/builds`).
- **Astro Islands Architecture (Zero-JS static prose + targeted hydration):**
  - `SearchModal` (`client:idle`) — Instant `⌘K` / `/` localized search dialog across all 60 sections per language.
  - `StyleTabs` (`client:visible`) — Interactive Radix-powered tab switcher & **Show All** toggle for all 6 Hunting Styles (and 8 Prowler Fortes).
  - `TocSpy` (`client:idle`) — `IntersectionObserver` scroll-spy for desktop + collapsible *Jump to section* on mobile/tablet.
  - `MobileNav` (`client:media="(max-width: 1024px)"`) — Responsive slide-over navigation drawer with language switcher.
  - `ThemeToggle` (`client:idle`) — Dark/light theme toggle persisted in `localStorage`.
- **Production SEO & Social Previews:**
  - Auto-generated multi-language XML sitemap (`sitemap-index.xml`) via `@astrojs/sitemap` with `xhtml:link` `hreflang` alternates.
  - Canonical URLs, `hreflang` (`en`, `id`, `es`, `x-default`), Open Graph (`og-image.jpg`), Twitter Cards, and JSON-LD structured data (`WebSite`, `TechArticle`, `BreadcrumbList`).
- **shadcn/ui & Tailwind CSS v4:** Reusable UI primitives (`Button`, `Badge`, `Card`, `Input`, `Dialog`, `Tabs`, `Separator`) with `@tailwindcss/typography`.
- **Dedicated Credits & Sources Page:** Available at `/credits` (`/id/credits`, `/es/credits`) with full attribution and direct links to all 15 source documents.

---

## Project Structure

```text
/
├── data/
│   ├── yawg-manifest.json       # Verified metadata index for all 15 source documents
│   ├── yawg-raw/                # Original 14 PDFs + Ket.docx from Awesomeosity/YAWGs
│   └── yawg-text/               # Extracted plain-text files used for verification
├── public/
├── src/
│   ├── components/
│   │   ├── islands/             # Hydrated React Islands (SearchModal, StyleTabs, TocSpy, MobileNav, ThemeToggle)
│   │   ├── ui/                  # shadcn/ui primitives (button, badge, card, dialog, input, separator, tabs)
│   │   └── GuideArticle.astro   # Shared article layout with breadcrumbs, tabs, and pagination
│   ├── content/
│   │   └── guides/
│   │       └── en/              # 15 weapons × 4 Markdown files (60 docs)
│   ├── data/
│   │   └── search-index.json    # Build-time search index for Cmd+K SearchModal
│   ├── layouts/
│   │   └── DocsLayout.astro     # 3-column docs shell (accordion sidebar, main prose, right TOC)
│   ├── lib/
│   │   ├── guides.ts            # Content collection queries & HTML style-section splitter
│   │   └── utils.ts             # Tailwind class merge helper (cn)
│   ├── pages/
│   │   ├── index.astro          # Overview & categorized weapon directory
│   │   ├── credits.astro        # Credits & verified source document table
│   │   └── guides/[weapon]/     # Dynamic weapon overview & sub-section routes
│   ├── styles/
│   │   └── global.css           # Tailwind v4 + shadcn CSS variables
│   └── content.config.ts        # Astro Content Collections Zod schema
├── astro.config.mjs
└── package.json
```

---

## Getting Started

All commands are run from the repository root using [Bun](https://bun.sh):

```bash
# Install dependencies
bun install

# Start local development server (background mode)
bun x astro dev --background

# Check background server status / logs / stop
bun x astro dev status
bun x astro dev logs
bun x astro dev stop

# Build static production site to ./dist/
bun run build

# Preview production build locally
bun run preview
```

---

## Contributing Translations

Want to add a new language or refine existing translations? See [CONTRIBUTING.md](./CONTRIBUTING.md) for the branch workflow, YAML frontmatter rules, and the MHGU **Do Not Translate** terminology glossary.

---

## Deploying to Vercel

This project is pre-configured for zero-config static deployment on [Vercel](https://vercel.com) via [`vercel.json`](./vercel.json):

- **Framework Preset:** Astro (`output: "static"`)
- **Install Command:** `bun install`
- **Build Command:** `bun run build`
- **Output Directory:** `dist`

Import `fatuhsa/yawg-mhgu` in the Vercel dashboard and deploy directly.

---

## Credits & Acknowledgments

- **Website & Repo:** [github.com/fatuhsa/yawg-mhgu](https://github.com/fatuhsa/yawg-mhgu)
- **Original YAWG Series Author:** **Awesomeosity** (`Awesomeosity#2516` on Discord) — [github.com/Awesomeosity/YAWGs](https://github.com/Awesomeosity/YAWGs)
- **Companion Calculator:** [Yet Another Damage Calculator Unite! (YADC)](https://awesomeosity.github.io/YADC_Web/index.html)
- **Game:** *Monster Hunter Generations Ultimate* (Capcom)
