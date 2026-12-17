---
title: "Tonfa — Overview"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Tonfa"
weapon: "Tonfa"
weaponSlug: "tonfa"
abbr: "Tonfa"
category: "Blademaster"
weaponOrder: 17
section: "overview"
sectionLabel: "Overview"
sectionOrder: 1
locale: "en"
pages: 0
summary: "Community Mod bringing Frontier's agile Short/Long Mode Tonfas, EX Evade, Aerial Bounces, Ryuki, and Sengoku Kenbu to MHGURecomp."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Intro

> **Community Mod Notice:** **Tonfa** is **not** part of vanilla MHGU. This guide documents the open-source mod [**MHGURecomp-Magnet-Spike**](https://github.com/403JT/MHGURecomp-Magnet-Spike) (`v0.4.3`) by **403JT**, targeting **MHGU 1.4.0** on **Windows x64 MHGURecomp 0.18.0**.

Originally exclusive to *Monster Hunter Frontier G/Z*, **Tonfa** is a fast, twin-wielded blunt Blademaster weapon featuring dual **Short** and **Long** pile-bunker modes, mid-air monster-bounce combos, Guard Points, **EX Evade**, **Ryuki** finishers, and **Sengoku Kenbu**.

### Mod Scope & Compatibility

- **Target Runtime:** Official **Windows x64 MHGURecomp 0.18.0** using `mods/Magnet-Spike/` (`exefs` + `romfs` loader) with **MHGU 1.4.0** (`0100770008DD8000`).
- **Smithy Slot:** Added as the **16th weapon category** on weapon-category page 3 right beside Magnet Spike (`type 25`, **124** enabled families; `80` families requiring Frontier's second animation bank remain disabled).
- **Multiplayer Status:** Connected multiplayer and split-screen are untested in `v0.4.3`; Short/Long modes, EX/Combo gauges, Ryuki, and Kaihou do not yet sync to remote hunters, and vanilla peers cannot load Tonfa hunters.
- **Save Warning:** Vanilla MHGU 1.4.0 cannot read Tonfa equipment rows (`type 25`). Always back up `%APPDATA%\MHGURecomp\save\` before installing and follow the safe-uninstall guide before removing the mod.

## At A Glance

### How Do I Play Tonfa?

- **Switch Short & Long Modes:** Press `R + A` for **Short Mode** (`1.2x` faster gauge fill, `+4%` attack, rapid close-range combos) or `R + X` for **Long Mode** (`+11%` attack, `+1 KO` per hit, extended pile-bunker reach and charges).
- **Manage Your Dual Gauges:**
  - **Top Blue Bar — EX (Dodge) Gauge:** Spent by **EX Evade** (`ZR` + stick), **EX-Armed Charge Release** (`Hold X` then `R`), and **Sengoku Kenbu** (`R + X + A`). Not lost when the timer expires.
  - **Bottom Red/Yellow Bar — Combo Gauge:** Fills on hits for `+4%` attack per bar (up to `+20%` at 5 bars) and `+5%` Ryuki buildup weight per bar; empties when the timer ring expires.
- **Bounce Through the Air:** Vault with `R + B` and chain `X → X → X` to bounce off monster hits (deals blunt damage without mount buildup).
- **Detonate Ryuki:** Build Ryuki hits on the monster, then press `X + A` (ground or air) for **Ryuki Finisher**, or unleash `R + X + A` for **Sengoku Kenbu → Kaihou**.

### Known Gaps in v0.4.3

- **Audio:** Tonfa attacks play weapon cues only; hunter voice, footsteps, armor foley, and system SE are not yet added.
- **Visuals & Moves:** Unsheathed double-tap Dash is disabled, hand auras have not been seen live, Ryuki Head/Body/Tail proc visuals are absent, 27 mesh animations are frozen at their first keyframe, and Charge / EX release / aerial ki blast have not been played live as complete moves.
- **Swing Trails & Effects:** `v0.4.3` wired pale grey-white swing trails across 88 arcs (41 motion slots), Ryuki buildup/detonate effects, and fixed the 19-material model-unit specular color bug.
