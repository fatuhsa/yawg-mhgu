---
title: "Magnet Spike — Senjata & Build"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Magnet Spike"
weapon: "Magnet Spike"
weaponSlug: "ms"
abbr: "MS"
category: "Blademaster"
weaponOrder: 16
section: "builds"
sectionLabel: "Senjata & Build"
sectionOrder: 4
locale: "id"
pages: 0
summary: "Progresi smithy (136 family), kebijakan balance, template armor MHGU, serta cara pasang dan uninstall aman di MHGURecomp."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Ringkasan Smithy & Progresi

Pada `MHGURecomp-Magnet-Spike` (`v0.4.3`), **Magnet Spike** hadir sebagai **kategori senjata ke-15** di **halaman 3 kategori senjata Smithy** (equipment type `12`).

- **136 Family Senjata:** Membagikan struktur forge, cabang upgrade, dan distribusi rarity secara read-only dengan tabel Great Sword MHGU (`weapon00BaseData` / `weaponCreateW00` / `weaponProcessW00`), dipetakan ke **40 model sumber Frontier yang kompatibel**.
- **Pembaruan Nama Senjata:** `NAME_CHANGES.md` menghapus awalan `MS` pada 13 cabang utama: **Avidya Magnet Spike**, **Tigrex Magnet Spike**, **Skeletal Magnet Spike**, **Infernal Magnet Spike**, **Alatreon Magnet Spike**, **Rusted Magnet Spike**, **Worn Magnet Spike**, **Aged Magnet Spike**, **Gold Magnet Spike**, **Silverwing Magnet Spike**, **Elderfrost Magnet Spike**, **Research Magnet Spike**, dan **Discovery Magnet Spike**.
- **Kebijakan Balance (`balance-3`):** Dikalibrasi di `porting/balance-policy.json` dengan `raw_percent: 95%`, `element_percent: 90%`, dan `magnetise_percent: 110%` agar combo skrip Guild rata-rata ~5–10% lebih lambat dari rata-rata 11 senjata melee MHGU pada target diam.

---

## Progresi Armor Set (Template MHGU)

Karena Magnet Spike memakai armor Blademaster MHGU standar, template mixed-set MHGU berikut berlaku dari Low Rank sampai Endgame:

- **Low Rank:** **Bujabujabu** (campuran `Bulldrome` + `Jaggi` untuk **Attack Up (L)**) atau set **Rathalos** untuk raw awal dan **Weakness Exploit**.
- **High Rank:** **Rathalos S** (**Attack Up (M/L)**, **Weakness Exploit**) atau **Ceanataur S** (**Razor Sharp**, **Critical Eye**).
- **G-Rank / Endgame:**
  - **Jho Ceana** (`Esurient XR` + `Ceanataur XR`) untuk **Sharpness +2**, **Razor Sharp**, **Weakness Exploit**, dan **Critical Boost** — cocok untuk cabang **Avidya Magnet Spike** maupun **Elderfrost Magnet Spike**.
  - **Neset** (`Ahtal-Ka`) untuk kombinasi fleksibel berbasis charm seperti **Focus** + **Guard** + **Crit**.

---

## Pemasangan & Uninstall Aman (v0.4.3)

### Memasang di Windows x64 MHGURecomp 0.18.0

1. Tutup **MHGURecomp** dan **backup seluruh folder save** (`%APPDATA%\MHGURecomp\save\`).
2. Unduh `Magnet-Spike-Tonfa-v0.4.3.zip` dari [403JT/MHGURecomp-Magnet-Spike](https://github.com/403JT/MHGURecomp-Magnet-Spike).
3. Salin folder `Magnet-Spike/` hasil ekstrak (berisi `exefs/subsdk1`, `exefs/FB08F1D20FD1204FE7070672777F869B.ips`, dan `romfs/`) ke dalam `MHGURecomp/mods/`.
4. Aktifkan `Magnet-Spike` di menu Mods (nonaktifkan mod lain yang memakai `exefs/subsdk1` atau senjata custom lain) lalu restart.

### Peringatan Uninstall Aman

**MHGU 1.4.0** vanilla tidak dapat membaca row Magnet Spike (`type 12`) dan akan crash jika masih terpasang. Sebelum menghapus mod:
- **Disarankan:** Kembalikan backup save pra-mod setelah menghapus `mods/Magnet-Spike`.
- **Jika ingin menyimpan progres:** Saat mod masih aktif, pakai senjata vanilla, hapus atau timpa Equipment Set yang memakai Magnet Spike atau Tonfa, **jual semua Magnet Spike dan Tonfa** di armory, simpan game, tutup MHGURecomp, baru hapus folder mod.
