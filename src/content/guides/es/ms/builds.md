---
title: "Magnet Spike — Armas y Builds"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Magnet Spike"
weapon: "Magnet Spike"
weaponSlug: "ms"
abbr: "MS"
category: "Blademaster"
weaponOrder: 16
section: "builds"
sectionLabel: "Armas y Builds"
sectionOrder: 4
locale: "es"
pages: 0
summary: "Forja y progresión (136 familias), política de balance, sets de MHGU e instalación/desinstalación segura en MHGURecomp."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Resumen de Forja y Progresión

En `MHGURecomp-Magnet-Spike` (`v0.4.3`), **Magnet Spike** aparece como la **15.ª categoría de arma** en la **página 3 de categorías de arma de la forja** (tipo de equipo `12`).

- **136 Familias de Armas:** Comparte en modo solo lectura la estructura de creación, mejoras y rareza de las tablas de Great Sword (`weapon00BaseData` / `weaponCreateW00` / `weaponProcessW00`), mapeadas a **40 modelos fuente compatibles de Frontier**.
- **Nombres Corregidos:** `NAME_CHANGES.md` eliminó el prefijo `MS` en 13 líneas emblemáticas: **Avidya Magnet Spike**, **Tigrex Magnet Spike**, **Skeletal Magnet Spike**, **Infernal Magnet Spike**, **Alatreon Magnet Spike**, **Rusted Magnet Spike**, **Worn Magnet Spike**, **Aged Magnet Spike**, **Gold Magnet Spike**, **Silverwing Magnet Spike**, **Elderfrost Magnet Spike**, **Research Magnet Spike** y **Discovery Magnet Spike**.
- **Política de Balance (`balance-3`):** Ajustada en `porting/balance-policy.json` con `raw_percent: 95%`, `element_percent: 90%` y `magnetise_percent: 110%`, calibrada para que los combos en Guild tarden un ~5–10% más que la media de las 11 clases cuerpo a cuerpo de MHGU sobre un objetivo estático.

---

## Progresión de Sets (Plantillas MHGU)

Al emplear armaduras Blademaster estándar de MHGU, funcionan las plantillas clásicas de mezcla:

- **Low Rank:** **Bujabujabu** (mezcla `Bulldrome` + `Jaggi` para **Attack Up (L)**) o **Rathalos** para raw inicial y **Weakness Exploit**.
- **High Rank:** **Rathalos S** (**Attack Up (M/L)**, **Weakness Exploit**) o **Ceanataur S** (**Razor Sharp**, **Critical Eye**).
- **G-Rank / Endgame:**
  - **Jho Ceana** (`Esurient XR` + `Ceanataur XR`) para **Sharpness +2**, **Razor Sharp**, **Weakness Exploit** y **Critical Boost**, ideal tanto para **Avidya Magnet Spike** como para **Elderfrost Magnet Spike**.
  - **Neset** (`Ahtal-Ka`) para configuraciones flexibles por talismán con **Focus**, **Guard** y **Crit**.

---

## Instalación y Desinstalación Segura (v0.4.3)

### Instalación en Windows x64 MHGURecomp 0.18.0

1. Cierra **MHGURecomp** y haz una **copia de seguridad completa** de `%APPDATA%\MHGURecomp\save\`.
2. Descarga `Magnet-Spike-Tonfa-v0.4.3.zip` desde [403JT/MHGURecomp-Magnet-Spike](https://github.com/403JT/MHGURecomp-Magnet-Spike).
3. Copia la carpeta extraída `Magnet-Spike/` (con `exefs/subsdk1`, `exefs/FB08F1D20FD1204FE7070672777F869B.ips` y `romfs/`) dentro de `MHGURecomp/mods/`.
4. Activa `Magnet-Spike` en la configuración de Mods (desactiva otros mods con `exefs/subsdk1` u otras armas personalizadas) y reinicia.

### Advertencia de Retirada Segura

**MHGU 1.4.0** vanilla no puede leer filas de Magnet Spike (`type 12`) y fallará si sigue equipada. Antes de quitar el mod:
- **Recomendado:** Restaura tu copia de seguridad previa tras borrar `mods/Magnet-Spike`.
- **Para conservar progreso:** Con el mod aún activo, equipa un arma vanilla, borra o sobrescribe cualquier Equipment Set que incluya Magnet Spike o Tonfa, **vende todas tus Magnet Spike y Tonfa** en la armería, guarda, cierra el juego y luego elimina la carpeta del mod.
