---
title: "Magnet Spike — Overview"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Magnet Spike"
weapon: "Magnet Spike"
weaponSlug: "ms"
abbr: "MS"
category: "Blademaster"
weaponOrder: 16
section: "overview"
sectionLabel: "Overview"
sectionOrder: 1
locale: "en"
pages: 0
summary: "Community Mod porting Frontier's dual-form Cutting & Impact Magnet Spike with Marker, Pin, and Magnetise to MHGURecomp."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Intro

> **Community Mod Notice:** **Magnet Spike** is **not** part of vanilla MHGU. This guide documents the open-source mod [**MHGURecomp-Magnet-Spike**](https://github.com/403JT/MHGURecomp-Magnet-Spike) (`v0.4.3`) by **403JT**, targeting **MHGU 1.4.0** on **Windows x64 MHGURecomp 0.18.0**.

Originally introduced in *Monster Hunter Frontier Z*, the **Magnet Spike** is a heavy transforming Blademaster weapon that switches seamlessly between **Cutting** form and **Impact** form while using magnetic markers to zip toward or repel away from monsters.

### Mod Scope & Compatibility

- **Target Runtime:** Official **Windows x64 MHGURecomp 0.18.0** using `mods/Magnet-Spike/` (`exefs` + `romfs` loader) with **MHGU 1.4.0** (`0100770008DD8000`).
- **Unsupported Targets:** Switch hardware, Switch emulators, non-Windows OS builds, and unverified MHGURecomp versions are outside the tested target.
- **Multiplayer Status:** Connected multiplayer and split-screen are untested in `v0.4.3`; vanilla peers cannot load Magnet Spike hunters.
- **Save Warning:** Vanilla MHGU 1.4.0 cannot read Magnet Spike equipment rows (`type 12`). Always back up `%APPDATA%\MHGURecomp\save\` before installing and follow the safe-uninstall steps before removing the mod.

## At A Glance

### How Do I Play Magnet Spike?

- **Switch Forms Anytime:** Press `Minus` while drawn to toggle between **Cutting** (long-reaching slashes) and **Impact** (blunt KO hits and Charged Strikes). Sheathing resets the weapon back to **Cutting** form.
- **Tag Monsters with Magnetic Marker:** Hold `ZR` (without `R`) to bring up the Insect Glaive-style aiming cursor, then press `ZR + A` to shoot a Magnetic Marker onto a large monster.
- **Magnetic Approach & Repulsion:** With 1 movement gauge bar and a valid marker, press `ZR + X` (`14–40 m`) to pull yourself directly to the monster, or `ZR + B` (`< 14 m`) to launch backward.
- **Build to Pin & Magnetise:** Spend 2+ bars with `R + X` into `X + A` for a **Magnetic Pin** finisher, and activate **Magnetise** (`R + Minus`) when your current form's gauge is full for an ~80-second boost (`110%` multiplier).

### Key Notes & Known Gaps (v0.4.3)

- **Glaive-Style Aim:** Cursor aiming (`ZR`) uses native third-person camera settings and right-stick inversion without overriding camera handling.
- **Known Visual Gap:** In `v0.4.3`, Magnet Spike still carries the converted model-unit specular color-atlas bug (its VFX fix lives on a separate `ms-balance-pass` branch).
- **Companion Weapon:** The `v0.4.3` package also bundles **Tonfa** on smithy page 3 alongside Magnet Spike.
