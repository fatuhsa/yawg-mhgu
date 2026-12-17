---
title: "Tonfa — Ringkasan"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Tonfa"
weapon: "Tonfa"
weaponSlug: "tonfa"
abbr: "Tonfa"
category: "Blademaster"
weaponOrder: 17
section: "overview"
sectionLabel: "Ringkasan"
sectionOrder: 1
locale: "id"
pages: 0
summary: "Mod komunitas yang menghadirkan Tonfa dari Frontier (Short/Long Mode, EX Evade, Aerial Bounce, Ryuki, Sengoku Kenbu) ke MHGURecomp."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Intro

> **Catatan Mod Komunitas:** **Tonfa** **bukan** senjata resmi MHGU vanilla. Panduan ini mendokumentasikan mod *open-source* [**MHGURecomp-Magnet-Spike**](https://github.com/403JT/MHGURecomp-Magnet-Spike) (`v0.4.3`) karya **403JT** untuk **MHGU 1.4.0** di **Windows x64 MHGURecomp 0.18.0**.

Sebelumnya eksklusif untuk *Monster Hunter Frontier G/Z*, **Tonfa** adalah senjata Blademaster tumpul ganda yang lincah dengan mekanik **Short Mode** dan **Long Mode**, pantulan udara beruntun di tubuh monster, Guard Point, **EX Evade**, **Ryuki**, serta **Sengoku Kenbu**.

### Cakupan & Kompatibilitas Mod

- **Target Runtime:** **Windows x64 MHGURecomp 0.18.0** resmi melalui loader `mods/Magnet-Spike/` (`exefs` + `romfs`) dengan data **MHGU 1.4.0** (`0100770008DD8000`).
- **Slot Smithy:** Ditambahkan sebagai **kategori senjata ke-16** di halaman 3 kategori senjata berdampingan dengan Magnet Spike (`type 25`, **124** family aktif; `80` family yang memerlukan bank animasi kedua Frontier tetap dinonaktifkan).
- **Status Multiplayer:** Multiplayer dan split-screen belum diuji di `v0.4.3`; mode Short/Long, EX/Combo gauge, Ryuki, dan Kaihou belum tersinkron ke pemain lain, dan pemain vanilla tidak dapat memuat hunter Tonfa.
- **Peringatan Save:** MHGU 1.4.0 vanilla tidak bisa membaca item Tonfa (`type 25`). Selalu backup `%APPDATA%\MHGURecomp\save\` sebelum memasang dan ikuti panduan uninstall aman sebelum menghapus mod.

## Sekilas Tentang Tonfa

### Bagaimana Cara Bermain Tonfa?

- **Ganti Short & Long Mode:** Tekan `R + A` untuk **Short Mode** (pengisian gauge `1.2x` lebih cepat, `+4%` attack, combo jarak dekat lincah) atau `R + X` untuk **Long Mode** (`+11%` attack, `+1 KO` per hit, jangkauan pile-bunker lebih panjang).
- **Kelola Dua Gauge:**
  - **Baris Biru Atas — EX (Dodge) Gauge:** Dipakai oleh **EX Evade** (`ZR` + stik), **EX-Armed Charge Release** (`Tahan X` lalu `R`), dan **Sengoku Kenbu** (`R + X + A`). Tidak hilang saat timer habis.
  - **Baris Merah/Kuning Bawah — Combo Gauge:** Terisi saat menyerang untuk `+4%` attack per bar (maksimal `+20%` di 5 bar) dan `+5%` bobot buildup Ryuki per bar; kosong saat cincin timer habis.
- **Pantulan Udara:** Melompat dengan `R + B` lalu rangkai `X → X → X` untuk memantul dari tubuh monster (damage tumpul tanpa buildup mount).
- **Ledakkan Ryuki:** Kumpulkan serangan Ryuki pada monster, lalu tekan `X + A` (darat atau udara) untuk **Ryuki Finisher**, atau tekan `R + X + A` untuk **Sengoku Kenbu → Kaihou**.

### Kekurangan Diketahui di v0.4.3

- **Audio:** Serangan Tonfa baru memutar efek senjata saja; suara hunter, langkah kaki, foley armor, dan sistem SE belum ditambahkan.
- **Visual & Gerakan:** Unsheathed double-tap Dash dimatikan, aura tangan belum terlihat di game, visual proc Ryuki Head/Body/Tail belum ada, 27 animasi mesh membeku di keyframe pertama, serta Charge / EX release / aerial ki blast belum diuji live sebagai gerakan penuh.
- **Jejak Ayunan & Efek:** `v0.4.3` menambahkan jejak ayunan abu-abu pucat pada 88 arc (41 motion slot), efek buildup/ledakan Ryuki, serta perbaikan bug specular warna pada 19 material efek.
