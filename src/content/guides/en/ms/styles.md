---
title: "Magnet Spike — Styles & Controls"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Magnet Spike"
weapon: "Magnet Spike"
weaponSlug: "ms"
abbr: "MS"
category: "Blademaster"
weaponOrder: 16
section: "styles"
sectionLabel: "Styles & Controls"
sectionOrder: 2
locale: "en"
pages: 0
summary: "Cutting & Impact form inputs, Magnetic Marker/Pin controls, Glaive-style aiming, and MHGU Hunting Style notes."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Controls & Style Rundown

All controls below use **Nintendo Switch button labels** (`+` = pressed together, `→` = follow-up input) from `CONTROLS.md` (`v0.4.3`).

- **Standing Draw:** `X` while sheathed (always draws into **Cutting** form; sheathing with `Y` also resets to Cutting).
- **Moving Draw Attack:** Move + `X` while sheathed.
- **Draw into Impact Guard:** Hold `R` + `X + A` while sheathed (enters Impact Guard and finishes in Impact neutral).
- **Sheathe:** `Y` while drawn outside of a combo.
- **Ordinary Roll / Sprint Roll:** `B` (without aiming or holding `R`); while sheathed, hold `R` + movement, then press `B` to sprint roll.
- **Form Switch / Transform Attack:** `Minus` from drawn neutral, or `Minus` during a horizontal attack follow-up window.
- **Aerial Attack:** `X` during a jump (Cutting downslash or Impact falling swings).

### Cutting Form (Community Mod)

Cutting form focuses on sweeping vertical and horizontal blade combos, evasive repositions, and timed guard counters.

- `X` → `X` → `X` - Full vertical route (Vertical 1 → Upslash → Vertical 2; or `X + A` for Upslash)
- `A` → `A` → `A` - Full horizontal route (Horizontal 1 → 2 → 3)
- `X + A` (after Vertical 2 or Horizontal 3) - Finishing Slash (magnetised extra hit lands on the swing)
- `R + X` - Magnetic Double Slash
- `R + X + A` (from neutral) - Magnetic Assault leap
- `R + B` - Retreat Slash
- `R + Y` or `R + A` - Magnetic Evasion (two variants; follow up with `X` for Evasion Upslash)
- **Hold R** + `ZR` (just before hit) - Timed Guard Counter (`X` or `X + A` follow-ups)

### Impact Form (Community Mod)

Impact form trades blade reach for heavy blunt strikes, KO buildup on monster heads, and high-commitment Charged Strikes.

- `X` / `X + A` (from neutral) - Down Swipe / Suplex
- `A` → `A` → `A` (stationary; hold 3rd `A`) - Triple Strike / Charged Strike (release at charge flash/sound)
- **Walking** `A` → `A` → `A` → `X + A` → `X + A` - Walking Overhead / Horizontal chain
- `R + X` / `R + X + A` - Magnetic Double Swipe / Magnetic Assault
- `R + Y` / `R + A` / `R + B` (follow with `X` or `A`) - Magnetic Evasion & Magnetic Shock
- **Hold R** + `ZR` (before hit) - Timed Guard & Guard Assault (`X` or `X + A` follow-up)

### Magnet & Pin Mechanics (Community Mod)

Magnetic gauge mechanics work in **both** Cutting and Impact forms:

- **Hold ZR** (without `R`) - Aim with right stick using MHGU's native pink Insect Glaive cursor (uses standard camera inversion & pitch limits; release `ZR` to hide)
- `ZR + A` (aimed at large monster) - Fire Magnetic Marker shot
- `ZR + X` (`14–40 m`, 1 gauge bar + stamina) - Magnetic Attraction toward marker (`X` during approach attacks; `B` cancels)
- `ZR + B` (`< 14 m`, 1 gauge bar) - Magnetic Repulsion away from marker
- `R + X` (release `X` while holding `R`), then `X + A` (2+ bars) - Magnetic Pin & Finisher (tap `X` / `A` rapidly during hold)
- `R + Minus` (when active form's gauge is full) - **Magnetise** (~80-second state boost; `110%` damage policy multiplier)

### MHGU Hunting Styles (Community Mod)

> **Style Compatibility Note:** Unlike vanilla weapons that alter core movesets per style, the Frontier Magnet Spike port preserves its Cutting/Impact moveset and Glaive-style `ZR` aim across **all 6 Hunting Styles** (`Guild`, `Striker`, `Aerial`, `Adept`, `Valor`, `Alchemy` verified in `exercise_glaive_aim_styles.py`).

- **Guild Style:** Baseline reference style verified across all motion-fix and aim/pin regression runs.
- **Striker / Alchemy / Aerial / Adept / Valor:** Supported by the `v0.4.3` aim and moveset hooks without style-specific Frontier locks; standard MHGU style differences (such as Hunter Art slot counts) follow the underlying hunter base class.
