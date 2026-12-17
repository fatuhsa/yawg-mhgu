---
title: "Magnet Spike — Weapons & Builds"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Magnet Spike"
weapon: "Magnet Spike"
weaponSlug: "ms"
abbr: "MS"
category: "Blademaster"
weaponOrder: 16
section: "builds"
sectionLabel: "Weapons & Builds"
sectionOrder: 4
locale: "en"
pages: 0
summary: "Smithy crafting (136 families), balance policy, progression/endgame skill sets, and MHGURecomp installation & safe uninstall."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Smithy & Progression Overview

In `MHGURecomp-Magnet-Spike` (`v0.4.3`), **Magnet Spike** is added as the **15th weapon category** on **weapon-category page 3** at the Smithy (equipment type `12`).

- **136 Weapon Families:** Shares its forge, upgrade tree structure, and rarity distribution read-only with MHGU's Great Sword tables (`weapon00BaseData` / `weaponCreateW00` / `weaponProcessW00`), mapped across **40 compatible Frontier source models**.
- **Updated Display Names:** `NAME_CHANGES.md` renamed 13 signature branches cleanly without an `MS` prefix, including **Avidya Magnet Spike**, **Tigrex Magnet Spike**, **Skeletal Magnet Spike**, **Infernal Magnet Spike**, **Alatreon Magnet Spike**, **Rusted Magnet Spike**, **Worn Magnet Spike**, **Aged Magnet Spike**, **Gold Magnet Spike**, **Silverwing Magnet Spike**, **Elderfrost Magnet Spike**, **Research Magnet Spike**, and **Discovery Magnet Spike**.
- **Balance Policy (`balance-3`):** Tuned in `porting/balance-policy.json` with `raw_percent: 95%`, `element_percent: 90%`, and `magnetise_percent: 110%`, calibrated so scripted Guild combos finish ~5–10% slower than the average of MHGU's 11 melee classes on a held target.

---

## Armor Set Progression (MHGU Templates)

Because Magnet Spike runs standard MHGU Blademaster armor, classic MHGU mixed-set templates apply from Low Rank to Endgame:

- **Low Rank:** **Bujabujabu** (`Bulldrome` + `Jaggi` mix for **Attack Up (L)**) or **Rathalos** armor for early raw & **Weakness Exploit**.
- **High Rank:** **Rathalos S** (**Attack Up (M/L)**, **Weakness Exploit**) or **Ceanataur S** (**Razor Sharp**, **Critical Eye**).
- **G-Rank / Endgame:**
  - **Jho Ceana** (`Esurient XR` + `Ceanataur XR`) for **Sharpness +2**, **Razor Sharp**, **Weakness Exploit**, and **Critical Boost** — ideal for **Avidya Magnet Spike** or **Elderfrost Magnet Spike** trees depending on natural sharpness.
  - **Neset** (`Ahtal-Ka`) for flexible charm-driven **Focus** + **Guard** + **Crit** setups.

---

## Installation & Safe Uninstall (v0.4.3)

### Installing on Windows x64 MHGURecomp 0.18.0

1. Close **MHGURecomp** and **back up your entire save folder** (`%APPDATA%\MHGURecomp\save\`).
2. Download `Magnet-Spike-Tonfa-v0.4.3.zip` from [403JT/MHGURecomp-Magnet-Spike](https://github.com/403JT/MHGURecomp-Magnet-Spike).
3. Copy the extracted `Magnet-Spike/` folder (containing `exefs/subsdk1`, `exefs/FB08F1D20FD1204FE7070672777F869B.ips`, and `romfs/`) into `MHGURecomp/mods/`.
4. Enable `Magnet-Spike` in Mods settings (disable conflicting `exefs/subsdk1` or custom-weapon mods) and restart.

### Safe Removal Warning

Vanilla **MHGU 1.4.0** cannot load Magnet Spike (`type 12`) rows and will crash if one is equipped. Before removing the mod:
- **Recommended:** Restore your pre-mod save backup after deleting `mods/Magnet-Spike`.
- **Keep Progress Path:** While the mod is still active, equip a vanilla weapon, clear any registered Equipment Sets referencing Magnet Spike or Tonfa, **sell all Magnet Spikes and Tonfas** at the armory, save, close the game, and then delete the mod folder.
