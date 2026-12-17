---
title: "Tonfa — Hunter Arts & Skills"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Tonfa"
weapon: "Tonfa"
weaponSlug: "tonfa"
abbr: "Tonfa"
category: "Blademaster"
weaponOrder: 17
section: "arts"
sectionLabel: "Hunter Arts"
sectionOrder: 3
locale: "en"
pages: 0
summary: "Universal Hunter Arts and MHGU armor skills directly wired in Tonfa's skill engine (tf_skills.c)."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Hunter Arts

As a *Monster Hunter Frontier* port, **Tonfa** does not add custom Frontier Hunter Arts and instead relies on MHGU's **universal Blademaster Hunter Arts**:

### Universal Hunter Arts

- **Absolute Evasion:** Emergency invulnerable evade that sheathes your Tonfas cleanly.
- **Absolute Readiness:** Invulnerable evade that keeps Tonfas drawn and restores **Sharpness**, valuable because rapid multi-hit combos consume sharpness quickly.
- **Fortress Walls / Castle Walls / Hunter's Oasis:** Optional utility arts depending on Hunting Style slot budget.

---

## Wired Armor Skills (`tf_skills.c`)

Unlike generic mod ports, `MHGURecomp-Magnet-Spike` explicitly wires specific MHGU armor skill IDs into Tonfa's skill engine (`porting/module/tf_skills.c`):

### Evade, Stamina & Aerial Skills

- **Evasion +1 / +2:** Directly adds `+4` (`+1`) or `+6` (`+2`) extra i-frame ticks (`-3` ticks with negative Evasion).
- **Constitution +1 / +2:** Scales Tonfa stamina consumption to `0.75x` (`+1`) or `0.5x` (`+2`).
- **Bubbly Dance:** When bubble status is active, grants `+1` effective Evasion and `+1` Constitution (capped at `+2`).
- **Marathon Runner:** Halves dash stamina drain (`0.5x`).
- **Evade Extender:** Hooked into Tonfa evasion distance logic for Steps/eligible draws.
- **Airborne:** Adds bonus bounce ticks (`+4` normal, `+2` Air EX) on aerial bounce routes.

### Charge, Guard & Utility Skills

- **Focus:** Speeds up Tonfa charge rate to `1.25x` (`0.833x` if negative Fast Charge).
- **Razor Sharp:** Halves sharpness loss across multi-hit combos (paired with **Mind's Eye** for bounce prevention).
- **Guard +1 / +2:** Directly upgrades Guard Point eligibility across Tonfa's Guard Point tiers (`tf_skill_gp`), letting higher-tier GP animations block heavier hits without knockback failure.
- **Artillery Novice / Expert:** Explicitly queried in `tf_skills_read` for explosive interactions.
- **Standard Blademaster DPS:** **Weakness Exploit**, **Critical Boost**, **Critical Eye**, and **Challenger +2** remain top damage priorities alongside **Razor Sharp**.
