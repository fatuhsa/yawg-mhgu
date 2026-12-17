---
title: "Tonfa — Armas y Builds"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Tonfa"
weapon: "Tonfa"
weaponSlug: "tonfa"
abbr: "Tonfa"
category: "Blademaster"
weaponOrder: 17
section: "builds"
sectionLabel: "Armas y Builds"
sectionOrder: 4
locale: "es"
pages: 0
summary: "Catálogo en forja (124 familias activas), plantillas de sets según tf_skills.c e instalación/desinstalación segura en v0.4.3."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Catálogo de Armas y Forja (`v0.4.3`)

En `MHGURecomp-Magnet-Spike` (`v0.4.3`), **Tonfa** aparece en la forja como la **16.ª categoría de arma** en la **página 3 de categorías**, justo al lado de Magnet Spike (tipo de equipo `25`).

- **124 Familias Activas:** De `204` filas catalogadas para el tipo 25 (`1.552` filas de nivel, `58` recetas de creación y `842` recetas de mejora), **124** familias de Tonfa se pueden forjar y mejorar en `v0.4.3`.
- **80 Familias Desactivadas:** Las familias que dependen del segundo banco auxiliar de animaciones de Frontier (`w11t1`) permanecen desactivadas en la forja y bloqueadas al equipar (`80/80` verificado).
- **Familias Destacadas (`tf_catalog_strings.inc`):** Incluye *Gold Secure*, *Silver Secure*, *Bronze Secure*, *Layla Tonfa*, *Elzeacta*, *Justice Croix*, *Emperor Thunderpole*, *Crimson Demon Tonfa* y *Burstwolf Tonfa "Show"*. (Las partidas antiguas de prueba con el prototipo *Faial Vishna* `(12, 137)` siguen funcionando sin conversión automática.)

---

## Progresión de Sets y Skills

Aprovecha las skills conectadas en `tf_skills.c` junto con el núcleo ofensivo de Blademaster:

- **Low Rank:** **Bujabujabu** (**Attack Up (L)**) o piezas iniciales de **Ceanataur** por **Razor Sharp** para mitigar el desgaste del filo.
- **High Rank:** **Ceanataur S** (**Razor Sharp**, **Critical Eye**) o **Rathalos S** (**Attack Up**, **Weakness Exploit**), sumando **Airborne** o **Evasion +1** con adornos o talismán.
- **G-Rank / Endgame:**
  - **Jho Ceana** (`Esurient XR` + `Ceanataur XR`) para **Sharpness +2**, **Razor Sharp**, **Weakness Exploit** y **Critical Boost**, ideal para combos constantes de Short/Long Mode y Sengoku Kenbu.
  - **Set Bubbly Dance / Evasión:** **Mizutsune X** (`Bubbly Dance` + `Resuscitate`) o **Neset** (`Ahtal-Ka`) combinando **Evasion +1/+2**, **Airborne**, **Focus** y **Guard +1/+2** según prefieras juego aéreo, EX Evade o contraataques con Guard Point.

---

## Instalación y Desinstalación Segura (v0.4.3)

### Instalación en Windows x64 MHGURecomp 0.18.0

1. Cierra **MHGURecomp** y haz **copia de seguridad de `%APPDATA%\MHGURecomp\save\`**.
2. Extrae `Magnet-Spike-Tonfa-v0.4.3.zip` desde [403JT/MHGURecomp-Magnet-Spike](https://github.com/403JT/MHGURecomp-Magnet-Spike) y copia `Magnet-Spike/` dentro de `MHGURecomp/mods/`.
3. Activa `Magnet-Spike` en Mods (desactiva cualquier otro mod con `exefs/subsdk1` o armas personalizadas) y reinicia.
4. Al actualizar desde `v0.4.2` o anterior, reemplaza `mods/Magnet-Spike`: las partidas y Tonfas fabricadas se conservan sin tener que forjarlas de nuevo.

### Advertencia Crítica de Desinstalación

**MHGU 1.4.0** vanilla devuelve `NULL` al buscar equipo de tipo 25 (`0x13f03c`) y lee memoria fuera de límites (mapeando el tipo 25 sobre ranuras de pechera) si quedan Tonfas equipadas o guardadas en el baúl.
- **Opción más segura:** Borra `mods/Magnet-Spike` y restaura tu **copia de seguridad previa al mod**.
- **Para conservar tu partida:** Con el mod aún activado, equipa un arma vanilla, borra o sobrescribe cualquier Equipment Set que incluya Tonfa o Magnet Spike, **vende todas tus Tonfas y Magnet Spikes** en la armería, guarda, cierra el juego y entonces elimina la carpeta del mod.
