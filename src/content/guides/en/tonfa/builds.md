---
title: "Tonfa — Weapons & Builds"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Tonfa"
weapon: "Tonfa"
weaponSlug: "tonfa"
abbr: "Tonfa"
category: "Blademaster"
weaponOrder: 17
section: "builds"
sectionLabel: "Weapons & Builds"
sectionOrder: 4
locale: "en"
pages: 0
summary: "Smithy catalog (124 enabled families), MHGU skill templates, and safe install/uninstall steps for Tonfa in v0.4.3."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Smithy & Weapon Catalog (`v0.4.3`)

In `MHGURecomp-Magnet-Spike` (`v0.4.3`), **Tonfa** appears at the Smithy as the **16th weapon category** on **weapon-category page 3**, right beside Magnet Spike (equipment type `25`).

- **124 Enabled Families:** Out of `204` cataloged type-25 rows (`1,552` level rows, `58` forge recipes, and `842` upgrade recipes), **124** Tonfa families are craftable and upgradeable in `v0.4.3`.
- **80 Disabled Families:** Families requiring Frontier's second auxiliary animation bank (`w11t1`) remain disabled in the smithy and blocked from direct equip (`80/80` verified).
- **Notable Catalog Families (`tf_catalog_strings.inc`):** Includes *Gold Secure*, *Silver Secure*, *Bronze Secure*, *Layla Tonfa*, *Elzeacta*, *Justice Croix*, *Emperor Thunderpole*, *Crimson Demon Tonfa*, and *Burstwolf Tonfa "Show"*. (Old test-kit saves with the legacy *Faial Vishna* prototype item `(12, 137)` remain functional without auto-conversion.)

---

## Armor Set & Skill Builds

Take advantage of the skills directly wired in `tf_skills.c` alongside standard MHGU Blademaster DPS:

- **Low Rank:** **Bujabujabu** (**Attack Up (L)**) or early **Ceanataur** pieces for **Razor Sharp** to sustain multi-hit sharpness.
- **High Rank:** **Ceanataur S** (**Razor Sharp**, **Critical Eye**) or **Rathalos S** (**Attack Up**, **Weakness Exploit**), adding **Airborne** or **Evasion +1** via charms/decorations.
- **G-Rank / Endgame:**
  - **Jho Ceana** (`Esurient XR` + `Ceanataur XR`) for **Sharpness +2**, **Razor Sharp**, **Weakness Exploit**, and **Critical Boost** — ideal for high-uptime Short/Long Mode combos and Sengoku Kenbu bursts.
  - **Bubbly Dance / Evasion Build:** **Mizutsune X** (`Bubbly Dance` + `Resuscitate`) or **Neset** (`Ahtal-Ka`) pairing **Evasion +1/+2**, **Airborne**, **Focus**, and **Guard +1/+2** depending on whether you lean into Aerial bounces, EX Evade, or Guard Point counters.

---

## Installation & Safe Uninstall (v0.4.3)

### Installing on Windows x64 MHGURecomp 0.18.0

1. Close **MHGURecomp** and **back up `%APPDATA%\MHGURecomp\save\`**.
2. Extract `Magnet-Spike-Tonfa-v0.4.3.zip` from [403JT/MHGURecomp-Magnet-Spike](https://github.com/403JT/MHGURecomp-Magnet-Spike) and place `Magnet-Spike/` into `MHGURecomp/mods/`.
3. Enable `Magnet-Spike` in Mods settings (disable any conflicting `exefs/subsdk1` or custom-weapon mod) and restart.
4. When updating from `v0.4.2` or earlier, replace `mods/Magnet-Spike` — saves and crafted Tonfas remain unchanged with no recrafting needed.

### Critical Safe-Uninstall Warning

Vanilla **MHGU 1.4.0** returns `NULL` for type-25 equipment lookups (`0x13f03c`) and reads out-of-bounds memory (mapping type 25 into Chest armor slots) if Tonfas remain equipped or stored in your Equipment Box.
- **Safest:** Delete `mods/Magnet-Spike` and restore your **pre-mod save backup**.
- **Keep Progress Path:** While the mod is still enabled, equip a vanilla weapon, clear registered Equipment Sets referencing Tonfa or Magnet Spike, **sell every Tonfa and Magnet Spike** at the armory, save, close the game, and then remove the mod folder.
