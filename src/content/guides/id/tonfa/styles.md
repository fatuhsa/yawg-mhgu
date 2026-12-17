---
title: "Tonfa — Style & Kontrol"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Tonfa"
weapon: "Tonfa"
weaponSlug: "tonfa"
abbr: "Tonfa"
category: "Blademaster"
weaponOrder: 17
section: "styles"
sectionLabel: "Style & Kontrol"
sectionOrder: 2
locale: "id"
pages: 0
summary: "Kontrol Short & Long Mode, EX Evade, Guard Point, Aerial Bounce combo, Ryuki Finisher, dan Sengoku Kenbu untuk Tonfa."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Kontrol & Rincian Style

Seluruh kontrol berikut memakai **label tombol Nintendo Switch** (`+` = tekan bersamaan, `→` = input lanjutan) dari `CONTROLS.md` (`v0.4.3`). Kamera stik kanan tetap berfungsi di semua gerakan Tonfa; Unsheathed Dash (tap ganda stik gerak) dinonaktifkan di `v0.4.3`.

- **Standing Draw:** `X` saat tersarung.
- **Moving Draw Attack:** Gerak + `X` saat tersarung.
- **Sheathe:** `Y` saat terhunus (posisi netral atau setelah combo).
- **Directional Step (Darat atau Udara):** `B` + stik gerak (bisa double-step).
- **Held Guard:** Tahan `R` (recoil/recovery/release ala Frontier; memakai aturan Guard Up & serangan unblockable MHGU).
- **Guard Points:** Aktif otomatis selama 12 serangan yang memiliki Guard Point.
- **EX Evade (Darat atau Udara):** `ZR` + stik (stik netral = Forward EX; memakai 1 bar EX; tidak pernah menyarungkan senjata; `R + Y` tidak melakukan apa pun di `v0.4.3`; pindah ke `R` pada GU Control Type 2/3).

### Short Mode (Community Mod)

Short Mode mengutamakan pengisian gauge (`1.2x`), `+4%` attack, dan lanjutan combo jarak dekat yang gesit.

- `R + A` (saat terhunus) - Beralih ke **Short Mode**
- `X` → `X` → `X` → `...` - Rantai combo dasar
- `A` → `A` - Combo tendangan / alternatif (bisa disisipkan dari rantai `X` atau setelah Step)
- **Tahan** `X` (lepas pada Lv1 / Lv2 / Lv3) - Thrust Charge
- **Tahan** `X`, lalu tekan `R` saat mengisi, lalu lepas - EX-Armed Charge Release (memakai 1 bar EX)
- `B` + stik - Directional Step (mendukung double-step)

### Long Mode (Community Mod)

Long Mode memanjangkan pile-bunker untuk jangkauan lebih jauh, `+11%` attack, `+1 KO` per hit, dan lanjutan charge khusus Long.

- `R + X` (saat terhunus) - Beralih ke **Long Mode**
- `X` → `X` → `X` → `...` - Rantai combo jangkauan panjang (`+1 KO` per hit)
- **Tahan** `X` (dari lanjutan Long Mode) - Long Mode Charge
- **Tahan** `R` - Guard (plus Guard Point otomatis pada 12 animasi yang mendukung)
- `A` → `A` - Rantai tendangan/serangan alternatif

### Aerial & EX Evade (Community Mod)

Tonfa menjaga tekanan di udara dengan melompat dan memantul beruntun di tubuh monster tanpa memicu mount.

- `R + B` (saat terhunus, netral atau di sela combo) - Jump / Vault Evade
- `X` → `X` → `X` (di udara) - Aerial Bounce Combo (memantul saat mengenai monster; tanpa buildup mount)
- `B` + stik (di udara) - Air Step
- `ZR` + stik (di udara) - Air EX Evade (memakai 1 bar EX)
- `A` / `R + X` / `R + A` / `X + A` (di udara) - Rute ganti mode udara, Glide, dan Fast Landing sesuai mode

### Ryuki & Sengoku Kenbu (Community Mod)

- `X + A` (darat atau udara) - **Ryuki Finisher** (meledakkan akumulasi Ryuki; `v0.4.3` menyertakan efek buildup hijau/kuning/merah, kontak finisher, denyut siap, lock-on, hitungan mundur, dan ledakan; efek/mekanik proc Head/Body/Tail belum tersedia)
- `R + X + A` - **Sengoku Kenbu → Kaihou** (menguras EX gauge lewat rentetan serangan cepat yang ditutup ledakan Kaihou sebesar `10%` / `20%` / `38%` attack senjata sesuai tier)
