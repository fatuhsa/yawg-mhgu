# Contributing to YAWG MHGU Docs

Thank you for helping make **Yet Another Weapon Guide (YAWG)** for *Monster Hunter Generations Ultimate (MHGU)* accessible to hunters in more languages!

This guide explains how to add a new translation or improve existing translations while keeping the site's structure and MHGU terminology accurate and consistent.

---

## 1. Repository & Branch Workflow

1. Fork and clone [github.com/fatuhsa/yawg-mhgu](https://github.com/fatuhsa/yawg-mhgu).
2. Create a dedicated branch from `main` for your language or fix:
   - New language: `feat/i18n-<locale>` (for example `feat/i18n-id`, `feat/i18n-es`, `feat/i18n-pt`, `feat/i18n-fr`)
   - Translation fix/improvement: `fix/i18n-<locale>-<weapon>` (for example `fix/i18n-id-gs`)
3. Keep translation work cleanly scoped per language so pull requests are easy to review.

---

## 2. File Structure for Translations

All guides live under `src/content/guides/<locale>/`, mirroring the English source (`src/content/guides/en/`):

```text
src/content/guides/
├── en/               # Canonical English source (15 weapons × 4 files = 60 files)
│   ├── gs/
│   │   ├── overview.md
│   │   ├── styles.md
│   │   ├── arts.md
│   │   └── builds.md
│   └── ... (bow, cb, db, gl, gs, hammer, hbg, hh, ig, ket, lance, lbg, ls, sa, sns)
├── id/               # Indonesian (on feat/i18n-id)
└── es/               # Spanish (on feat/i18n-es)
```

### Adding a New Locale Code

If your language code (`<locale>`) is not yet registered, add it in three places:

1. `src/content.config.ts` → `locale: z.enum(['en', 'id', 'es', '<locale>'])`
2. `astro.config.mjs` → `i18n.locales: ['en', 'id', 'es', '<locale>']`
3. `src/lib/guides.ts` → `getOrderedGuides(locale: ...)`

---

## 3. Frontmatter Rules

Every Markdown file starts with YAML frontmatter validated by Astro Content Collections (Zod).

### Keep These Fields Identical to `en/`
Do **not** modify these fields:
- `docTitle`
- `weapon`
- `weaponSlug`
- `abbr`
- `category` (`"Blademaster"`, `"Gunner"`, or `"Prowler"`)
- `weaponOrder`
- `section` (`"overview"`, `"styles"`, `"arts"`, or `"builds"`)
- `sectionOrder`
- `pages`
- `styles`
- `sourceRepo`

### Localize Only These Fields
- `locale`: Your ISO language code (e.g. `"id"`, `"es"`).
- `sectionLabel`: Localized tab label for the 4 sub-pages:

| `section` | `en` | `id` | `es` |
| :--- | :--- | :--- | :--- |
| `overview` | `Overview` | `Ringkasan` | `Resumen` |
| `styles` (Hunter) | `Styles & Controls` | `Style & Kontrol` | `Estilos y Controles` |
| `styles` (Prowler/`ket`) | `Fortes & Controls` | `Forte & Kontrol` | `Fortes y Controles` |
| `arts` (Hunter) | `Hunter Arts` | `Hunter Arts` | `Hunter Arts` |
| `arts` (Prowler/`ket`) | `Support & Skills` | `Support & Skill` | `Support y Skills` |
| `builds` | `Weapons & Builds` | `Senjata & Build` | `Armas y Builds` |

- `title`: `"<weapon> — <sectionLabel>"` (keep `<weapon>` in English, e.g. `"Great Sword — Ringkasan"`).
- `summary`: Short 1–2 sentence localized summary. Avoid unescaped double quotes (`"`) inside double-quoted YAML strings.

---

## 4. Translation Guidelines — Do Not Translate MHGU Terms

To avoid confusion with in-game menus, wikis, calculators (YADC), and mixed-set builders, **keep all MHGU in-game names and core mechanics in English**:

- **Weapons & Classes:** `Great Sword` (`GS`), `Long Sword` (`LS`), `Sword and Shield` (`SnS`), `Dual Blades` (`DB`), `Hammer`, `Hunting Horn` (`HH`), `Lance`, `Gunlance` (`GL`), `Switch Axe` (`SA`), `Charge Blade` (`CB`), `Insect Glaive` (`IG`), `Light Bowgun` (`LBG`), `Heavy Bowgun` (`HBG`), `Bow`, `Prowler`, `Ket`, `Blademaster`, `Gunner`.
- **Hunting Styles & Prowler Fortes:** `Guild Style`, `Striker Style`, `Aerial Style`, `Adept Style`, `Valor Style`, `Alchemy Style`, `Charisma`, `Fighting`, `Protection`, `Assist`, `Healing`, `Bombing`, `Gathering`, `Beast`.
- **Combat Mechanics & Stats:** `Valor State`, `Valor Gauge`, `Valor Sheathe`, `Adept Dodge`, `Adept Guard`, `Adept Evade`, `Alchemy Barrel`, `SP State`, `SP Mode`, `SP Art`, `Hunter Art` (`HA`), `Guard Point` (`GP`), `Super Armor`, `I-frames`, `KO`, `Exhaust`, `Stagger`, `Mount`, `Cart`, `Critical Distance`, `Sharpness`, `Affinity`, `Raw`, `Element`, `Status`, `Motion Value` (`MV`), `Hitzone`, `Phial`, `Kinsect`, `Extract`, `Melody`, `Encore`, `Rapid Fire`, `Siege Mode`, `Crouching Fire`, `Internal Ammo`, `Coating`, `Shelling`, `Heat Gauge`, `Wyvern's Fire`, `Demon Mode`, `Archdemon Mode`, `Spirit Gauge`, `Spirit Level`, `Sword Mode`, `Axe Mode`, `Red Shield`, `SAED`, `AED`, `Support Gauge`, `Acorn`, `Forte`.
- **Move Names, Hunter Arts, Support Abilities & Inputs:** Keep all button inputs (`X`, `A`, `B`, `Y`, `R`, `X + A`, `Sp. Attack`) and attack/art/ammo/melody/coating names in English (e.g., `Strong Charge`, `Side Slap`, `Absolute Readiness`, `Lion's Maw`, `Piercing Boomerangs`, `Pierce Lv. 1`).
- **Skills, Gear, Monsters & Ranks:** `Weakness Exploit`, `Critical Boost`, `Critical Eye`, `Crit Draw`, `Focus`, `Challenger`, `Handicraft`, `Sharpness +1/+2`, `Razor Sharp`, `Repeat Offender`, `Attack Up`, `Artillery`, `Guard`, `Guard Up`, `Load Up`, `Pierce Up`, `Normal/Rapid Up`, `Shot Booster`, `Recoil Down`, `Boomerang Pro`, `World's Strongest`, `Low Rank`, `High Rank`, `G-Rank`, `Endgame`, `Village`, `Hub`, `Deviant`, `Hyper`, `EX`, `Ahtal-Ka`, `Neset`, `Jho Ceana`, `Bujabujabu`, `Hayabusa Feather`, `Mega Dash Juice`, `Palico`, `Palico Dojo`, `Awesomeosity`, `YAWG`, `YADC`.

---

## 5. Heading & Content Parity

- **Translate completely:** Do not summarize, omit bullet points, or drop numeric motion values/stats.
- **Keep exact heading counts:** Your translated file must have the exact same number of `##` and `###` headings as the corresponding `en/` file.
- **Keep `###` headings in `styles.md` and `arts.md` in English:**
  - In `styles.md`, headings like `### Guild Style`, `### Valor Style`, `### Charisma`, and `### Beast Controls` are parsed directly by the interactive `StyleTabs` component.
  - In `arts.md`, keep individual Hunter Art and Support Ability `###` names in English so players can match them directly in-game.
- **Fix PDF typos naturally:** If the English source contains PDF extraction typos (e.g. merged words like `Makeyour` or `performboth`), write clean, natural prose in your target language.

---

## 6. Local Verification Before Opening a PR

Run a production build locally to confirm Astro validates every frontmatter schema cleanly:

```bash
bun install
bun run build
```

### Pull Request Checklist
- [ ] All translated files are placed under `src/content/guides/<locale>/<weapon>/`.
- [ ] Frontmatter `locale` is set correctly and unchanged fields match `en/`.
- [ ] All MHGU in-game terms, weapons, styles, skills, arts, moves, and monster names remain untranslated.
- [ ] Heading structure (`##` / `###`) matches `en/`, especially in `styles.md` and `arts.md`.
- [ ] `bun run build` passes with zero errors.
- [ ] Original attribution to **Awesomeosity** (`Awesomeosity/YAWGs`) is preserved.
