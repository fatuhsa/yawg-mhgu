---
title: "Tonfa — Hunter Arts & Skill"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Tonfa"
weapon: "Tonfa"
weaponSlug: "tonfa"
abbr: "Tonfa"
category: "Blademaster"
weaponOrder: 17
section: "arts"
sectionLabel: "Hunter Arts"
sectionOrder: 3
locale: "id"
pages: 0
summary: "Hunter Arts universal dan daftar armor skill MHGU yang terhubung langsung ke sistem skill Tonfa (tf_skills.c)."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Hunter Arts

Sebagai port *Monster Hunter Frontier*, **Tonfa** tidak menambahkan Hunter Art khusus Frontier dan mengandalkan **Hunter Arts universal Blademaster** milik MHGU:

### Hunter Arts Universal

- **Absolute Evasion:** Menghindar kebal instan yang menyarungkan Tonfa dengan aman.
- **Absolute Readiness:** Menghindar kebal dengan Tonfa tetap terhunus sambil memulihkan **Sharpness**, sangat membantu karena serangan cepat Tonfa menggerus sharpness dengan cepat.
- **Fortress Walls / Castle Walls / Hunter's Oasis:** Opsi utilitas tambahan sesuai slot Hunter Art yang tersedia.

---

## Armor Skill yang Terhubung (`tf_skills.c`)

`MHGURecomp-Magnet-Spike` secara eksplisit memetakan ID skill armor MHGU tertentu ke mesin skill Tonfa (`porting/module/tf_skills.c`):

### Skill Evade, Stamina & Udara

- **Evasion +1 / +2:** Menambah `+4` (`+1`) atau `+6` (`+2`) tick i-frame ekstra (`-3` tick jika Evasion negatif).
- **Constitution +1 / +2:** Mengalikan konsumsi stamina Tonfa menjadi `0.75x` (`+1`) atau `0.5x` (`+2`).
- **Bubbly Dance:** Saat status gelembung aktif, memberi `+1` Evasion dan `+1` Constitution (maksimal `+2`).
- **Marathon Runner:** Mengurangi konsumsi stamina dash menjadi setengah (`0.5x`).
- **Evade Extender:** Terhubung ke logika jarak menghindar untuk Step dan draw tertentu.
- **Airborne:** Menambah tick pantulan udara (`+4` normal, `+2` Air EX) pada rute pantulan udara.

### Skill Charge, Guard & Utilitas

- **Focus:** Mempercepat laju charge Tonfa menjadi `1.25x` (`0.833x` jika Fast Charge negatif).
- **Razor Sharp:** Memotong kehilangan sharpness hingga setengah pada combo multi-hit (dipasangkan dengan **Mind's Eye** untuk mencegah pantulan senjata).
- **Guard +1 / +2:** Langsung meningkatkan kelayakan tier Guard Point Tonfa (`tf_skill_gp`), memungkinkan animasi GP tier lebih tinggi menahan serangan berat.
- **Artillery Novice / Expert:** Diperiksa secara eksplisit di `tf_skills_read` untuk interaksi ledakan.
- **DPS Blademaster Standar:** **Weakness Exploit**, **Critical Boost**, **Critical Eye**, dan **Challenger +2** tetap menjadi prioritas utama bersama **Razor Sharp**.
