---
title: "Magnet Spike — Style & Kontrol"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Magnet Spike"
weapon: "Magnet Spike"
weaponSlug: "ms"
abbr: "MS"
category: "Blademaster"
weaponOrder: 16
section: "styles"
sectionLabel: "Style & Kontrol"
sectionOrder: 2
locale: "id"
pages: 0
summary: "Kontrol form Cutting & Impact, Magnetic Marker/Pin, bidik ala Insect Glaive, dan catatan Hunting Style di MHGU."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Kontrol & Rincian Style

Seluruh kontrol berikut menggunakan **label tombol Nintendo Switch** (`+` = tekan bersamaan, `→` = input lanjutan) berdasarkan `CONTROLS.md` (`v0.4.3`).

- **Draw Berdiri:** `X` saat tersarung (selalu masuk ke form **Cutting**; menyarungkan dengan `Y` juga mereset ke Cutting).
- **Draw Sambil Bergerak:** Gerak + `X` saat tersarung.
- **Draw ke Impact Guard:** Tahan `R` + `X + A` saat tersarung (langsung masuk Impact Guard lalu berakhir di posisi netral Impact).
- **Sheathe:** `Y` saat terhunus di luar combo.
- **Roll Biasa / Sprint Roll:** `B` (tanpa membidik atau menahan `R`); saat tersarung, tahan `R` + arah gerak lalu tekan `B` untuk sprint roll.
- **Ganti Form / Transform Attack:** `Minus` dari posisi netral terhunus, atau `Minus` saat jendela lanjutan serangan horizontal.
- **Serangan Udara:** `X` saat melompat (tebasan turun Cutting atau ayunan jatuh Impact).

### Cutting Form (Community Mod)

Form Cutting berfokus pada combo tebasan vertikal/horizontal berjangkauan luas, manuver menghindar, dan guard counter presisi.

- `X` → `X` → `X` - Rute vertikal penuh (Vertical 1 → Upslash → Vertical 2; atau `X + A` untuk Upslash)
- `A` → `A` → `A` - Rute horizontal penuh (Horizontal 1 → 2 → 3)
- `X + A` (setelah Vertical 2 atau Horizontal 3) - Finishing Slash (hit tambahan bermagnet mendarat di ayunan akhir)
- `R + X` - Magnetic Double Slash
- `R + X + A` (dari netral) - Lompatan Magnetic Assault
- `R + B` - Retreat Slash
- `R + Y` atau `R + A` - Magnetic Evasion (dua varian; lanjutkan `X` untuk Evasion Upslash)
- **Tahan R** + `ZR` (tepat sebelum kena hit) - Timed Guard Counter (lanjutan `X` atau `X + A`)

### Impact Form (Community Mod)

Form Impact mengutamakan serangan tumpul berat, akumulasi KO di kepala monster, serta Charged Strike bertenaga besar.

- `X` / `X + A` (dari netral) - Down Swipe / Suplex
- `A` → `A` → `A` (diam di tempat; tahan `A` ke-3) - Triple Strike / Charged Strike (lepas saat kilatan/suara charge)
- **Sambil berjalan** `A` → `A` → `A` → `X + A` → `X + A` - Rangkaian Walking Overhead / Horizontal
- `R + X` / `R + X + A` - Magnetic Double Swipe / Magnetic Assault
- `R + Y` / `R + A` / `R + B` (lanjutkan `X` atau `A`) - Magnetic Evasion & Magnetic Shock
- **Tahan R** + `ZR` (sebelum hit) - Timed Guard & Guard Assault (lanjutan `X` atau `X + A`)

### Magnet & Pin Mechanics (Community Mod)

Mekanik gauge magnet aktif di **kedua** form (Cutting maupun Impact):

- **Tahan ZR** (tanpa `R`) - Membidik dengan stik kanan memakai kursor pink Insect Glaive bawaan MHGU (mengikuti setelan kamera normal; lepas `ZR` untuk menyembunyikan)
- `ZR + A` (arahkan ke monster besar) - Tembak Magnetic Marker
- `ZR + X` (`14–40 m`, 1 bar gauge + stamina) - Tarikan magnet menuju marker (`X` saat meluncur untuk menyerang; `B` membatalkan)
- `ZR + B` (`< 14 m`, 1 bar gauge) - Tolakan magnet menjauhi marker
- `R + X` (lepas `X` sambil tetap tahan `R`), lalu `X + A` (2+ bar) - Magnetic Pin & Finisher (tekan cepat `X` / `A` saat menahan)
- `R + Minus` (saat gauge form aktif penuh) - **Magnetise** (buff ~80 detik; pengali kebijakan balance `110%`)

### MHGU Hunting Styles (Community Mod)

> **Catatan Kompatibilitas Style:** Tidak seperti senjata vanilla yang mengubah moveset tiap style, port Frontier Magnet Spike mempertahankan moveset Cutting/Impact dan bidik `ZR` ala Glaive di **seluruh 6 Hunting Styles** (`Guild`, `Striker`, `Aerial`, `Adept`, `Valor`, `Alchemy` terverifikasi di `exercise_glaive_aim_styles.py`).

- **Guild Style:** Style dasar acuan yang dipakai di seluruh pengujian perbaikan motion dan bidik/pin.
- **Striker / Alchemy / Aerial / Adept / Valor:** Didukung oleh hook moveset dan bidik `v0.4.3` tanpa penguncian Frontier per style; perbedaan dasar style MHGU (seperti jumlah slot Hunter Art) mengikuti kelas hunter bawaan.
