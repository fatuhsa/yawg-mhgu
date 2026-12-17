---
title: "Tonfa — Senjata & Build"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Tonfa"
weapon: "Tonfa"
weaponSlug: "tonfa"
abbr: "Tonfa"
category: "Blademaster"
weaponOrder: 17
section: "builds"
sectionLabel: "Senjata & Build"
sectionOrder: 4
locale: "id"
pages: 0
summary: "Katalog smithy (124 family aktif), template armor MHGU sesuai tf_skills.c, serta panduan pasang dan uninstall aman v0.4.3."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Katalog Senjata & Smithy (`v0.4.3`)

Pada `MHGURecomp-Magnet-Spike` (`v0.4.3`), **Tonfa** muncul di Smithy sebagai **kategori senjata ke-16** di **halaman 3 kategori senjata**, tepat di sebelah Magnet Spike (equipment type `25`).

- **124 Family Aktif:** Dari `204` baris type-25 yang terdaftar (`1.552` baris level, `58` resep forge, dan `842` resep upgrade), **124** family Tonfa dapat dibuat dan di-upgrade di `v0.4.3`.
- **80 Family Nonaktif:** Family yang memerlukan bank animasi kedua Frontier (`w11t1`) tetap dinonaktifkan di smithy dan diblokir dari equip langsung (`80/80` terverifikasi).
- **Contoh Family di Katalog (`tf_catalog_strings.inc`):** Mencakup *Gold Secure*, *Silver Secure*, *Bronze Secure*, *Layla Tonfa*, *Elzeacta*, *Justice Croix*, *Emperor Thunderpole*, *Crimson Demon Tonfa*, dan *Burstwolf Tonfa "Show"*. (Save test-kit lama dengan prototipe *Faial Vishna* `(12, 137)` tetap berfungsi tanpa konversi otomatis.)

---

## Progresi Armor Set & Skill Build

Manfaatkan skill yang terhubung di `tf_skills.c` bersama skill DPS Blademaster MHGU standar:

- **Low Rank:** **Bujabujabu** (**Attack Up (L)**) atau bagian awal **Ceanataur** untuk **Razor Sharp** agar sharpness tidak cepat habis saat combo cepat.
- **High Rank:** **Ceanataur S** (**Razor Sharp**, **Critical Eye**) atau **Rathalos S** (**Attack Up**, **Weakness Exploit**), ditambah **Airborne** atau **Evasion +1** lewat charm/dekorasi.
- **G-Rank / Endgame:**
  - **Jho Ceana** (`Esurient XR` + `Ceanataur XR`) untuk **Sharpness +2**, **Razor Sharp**, **Weakness Exploit**, dan **Critical Boost** — ideal untuk uptime Short/Long Mode dan ledakan Sengoku Kenbu.
  - **Build Bubbly Dance / Evasion:** **Mizutsune X** (`Bubbly Dance` + `Resuscitate`) atau **Neset** (`Ahtal-Ka`) yang memadukan **Evasion +1/+2**, **Airborne**, **Focus**, dan **Guard +1/+2** sesuai gaya main Aerial bounce, EX Evade, atau Guard Point.

---

## Pemasangan & Uninstall Aman (v0.4.3)

### Memasang di Windows x64 MHGURecomp 0.18.0

1. Tutup **MHGURecomp** dan **backup `%APPDATA%\MHGURecomp\save\`**.
2. Ekstrak `Magnet-Spike-Tonfa-v0.4.3.zip` dari [403JT/MHGURecomp-Magnet-Spike](https://github.com/403JT/MHGURecomp-Magnet-Spike) lalu salin `Magnet-Spike/` ke `MHGURecomp/mods/`.
3. Aktifkan `Magnet-Spike` di menu Mods (nonaktifkan mod lain yang memakai `exefs/subsdk1` atau senjata custom lain) dan restart.
4. Saat memperbarui dari `v0.4.2` atau versi sebelumnya, cukup ganti folder `mods/Magnet-Spike` — save dan Tonfa yang sudah dibuat tidak perlu ditempa ulang.

### Peringatan Penting Uninstall Aman

**MHGU 1.4.0** vanilla mengembalikan `NULL` untuk pencarian equipment type-25 (`0x13f03c`) dan membaca memori di luar batas (memetakan type 25 ke slot Chest armor) jika Tonfa masih terpasang atau tersimpan di Equipment Box.
- **Paling Aman:** Hapus `mods/Magnet-Spike` lalu pulihkan **backup save pra-mod**.
- **Jika ingin mempertahankan progres:** Saat mod masih aktif, pakai senjata vanilla, hapus atau timpa Equipment Set yang memakai Tonfa atau Magnet Spike, **jual seluruh Tonfa dan Magnet Spike** di armory, simpan game, tutup game, barulah hapus folder mod.
