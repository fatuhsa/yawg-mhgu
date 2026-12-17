---
title: "Magnet Spike — Ringkasan"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Magnet Spike"
weapon: "Magnet Spike"
weaponSlug: "ms"
abbr: "MS"
category: "Blademaster"
weaponOrder: 16
section: "overview"
sectionLabel: "Ringkasan"
sectionOrder: 1
locale: "id"
pages: 0
summary: "Mod komunitas yang menghadirkan Magnet Spike (Cutting & Impact form, Marker, Pin, Magnetise) dari Frontier ke MHGURecomp."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Intro

> **Catatan Mod Komunitas:** **Magnet Spike** **bukan** senjata resmi MHGU vanilla. Panduan ini mendokumentasikan mod *open-source* [**MHGURecomp-Magnet-Spike**](https://github.com/403JT/MHGURecomp-Magnet-Spike) (`v0.4.3`) karya **403JT** untuk **MHGU 1.4.0** di **Windows x64 MHGURecomp 0.18.0**.

Berasal dari *Monster Hunter Frontier Z*, **Magnet Spike** adalah senjata Blademaster berat yang bisa bertransformasi antara form **Cutting** dan **Impact**, sambil menembakkan penanda magnet untuk mendekat atau menjauh dari monster secara instan.

### Cakupan & Kompatibilitas Mod

- **Target Runtime:** **Windows x64 MHGURecomp 0.18.0** resmi melalui loader `mods/Magnet-Spike/` (`exefs` + `romfs`) dengan data **MHGU 1.4.0** (`0100770008DD8000`).
- **Target Tidak Didukung:** Hardware Switch, emulator Switch, OS selain Windows x64, dan versi MHGURecomp lain berada di luar target teruji.
- **Status Multiplayer:** Multiplayer dan split-screen belum diuji di `v0.4.3`; pemain vanilla tidak bisa memuat hunter yang memakai Magnet Spike.
- **Peringatan Save:** MHGU 1.4.0 vanilla tidak bisa membaca item Magnet Spike (`type 12`). Selalu buat backup `%APPDATA%\MHGURecomp\save\` sebelum memasang mod dan ikuti langkah uninstall aman sebelum menghapusnya.

## Sekilas Tentang Magnet Spike

### Bagaimana Cara Bermain Magnet Spike?

- **Ganti Form Kapan Saja:** Tekan `Minus` saat senjata terhunus untuk beralih antara **Cutting** (tebasan jangkauan jauh) dan **Impact** (serangan tumpul KO & Charged Strike). Menyarungkan senjata selalu mereset form kembali ke **Cutting**.
- **Tandai Monster dengan Magnetic Marker:** Tahan `ZR` (tanpa `R`) untuk memunculkan kursor bidik bergaya Insect Glaive, lalu tekan `ZR + A` untuk menembakkan Magnetic Marker ke monster besar.
- **Tarikan & Tolakan Magnet:** Dengan 1 bar gauge gerakan dan marker aktif, tekan `ZR + X` (`14–40 m`) untuk meluncur mendekati monster, atau `ZR + B` (`< 14 m`) untuk melontarkan diri menjauh.
- **Pin & Magnetise:** Gunakan 2+ bar dengan `R + X` lalu `X + A` untuk finisher **Magnetic Pin**, dan aktifkan **Magnetise** (`R + Minus`) saat gauge form aktif penuh untuk buff ~80 detik (`110%` multiplier).

### Catatan & Kekurangan Diketahui (v0.4.3)

- **Bidik Bergaya Glaive:** Kursor `ZR` memakai pengaturan kamera third-person bawaan dan inversi stik kanan tanpa menimpa logika kamera normal.
- **Bug Efek Diketahui:** Pada `v0.4.3`, Magnet Spike masih memiliki bug specular color-atlas pada efek model-unit (perbaikan efeknya berada di cabang `ms-balance-pass`).
- **Senjata Pendamping:** Paket `v0.4.3` juga menyertakan **Tonfa** di halaman 3 smithy berdampingan dengan Magnet Spike.
