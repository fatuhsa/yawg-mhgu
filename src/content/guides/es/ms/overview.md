---
title: "Magnet Spike — Resumen"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Magnet Spike"
weapon: "Magnet Spike"
weaponSlug: "ms"
abbr: "MS"
category: "Blademaster"
weaponOrder: 16
section: "overview"
sectionLabel: "Resumen"
sectionOrder: 1
locale: "es"
pages: 0
summary: "Mod comunitario que porta el Magnet Spike de Frontier (formas Cutting e Impact, Marker, Pin y Magnetise) a MHGURecomp."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Intro

> **Nota de Mod Comunitario:** **Magnet Spike** **no** forma parte de MHGU vanilla. Esta guía documenta el mod *open-source* [**MHGURecomp-Magnet-Spike**](https://github.com/403JT/MHGURecomp-Magnet-Spike) (`v0.4.3`) de **403JT**, diseñado para **MHGU 1.4.0** en **Windows x64 MHGURecomp 0.18.0**.

Introducida originalmente en *Monster Hunter Frontier Z*, la **Magnet Spike** es un arma Blademaster pesada capaz de alternar entre las formas **Cutting** e **Impact**, utilizando marcadores magnéticos para atraer o repeler al cazador frente al monstruo.

### Alcance y Compatibilidad del Mod

- **Entorno objetivo:** **Windows x64 MHGURecomp 0.18.0** oficial mediante el cargador `mods/Magnet-Spike/` (`exefs` + `romfs`) con datos de **MHGU 1.4.0** (`0100770008DD8000`).
- **Plataformas no soportadas:** Consolas Switch, emuladores Switch, otros sistemas operativos y otras versiones de MHGURecomp quedan fuera de las pruebas verificadas.
- **Estado multijugador:** El multijugador conectado y la pantalla dividida no se han probado en `v0.4.3`; los jugadores vanilla no pueden cargar cazadores con Magnet Spike.
- **Advertencia de guardado:** MHGU 1.4.0 vanilla no puede leer filas de equipo Magnet Spike (`type 12`). Haz siempre una copia de seguridad de `%APPDATA%\MHGURecomp\save\` antes de instalar y sigue la desinstalación segura al retirarlo.

## De un Vistazo

### ¿Cómo se Juega Magnet Spike?

- **Cambia de Forma en Cualquier Momento:** Pulsa `Minus` con el arma desenvainada para alternar entre **Cutting** (cortes de gran alcance) e **Impact** (golpes contundentes de KO y Charged Strike). Al envainar se reinicia siempre a **Cutting**.
- **Marca al Monstruo:** Mantén `ZR` (sin `R`) para abrir el cursor estilo Insect Glaive y pulsa `ZR + A` para disparar un Magnetic Marker sobre un monstruo grande.
- **Atracción y Repulsión Magnética:** Con 1 barra de medidor y un marcador activo, pulsa `ZR + X` (`14–40 m`) para lanzarte hacia el monstruo, o `ZR + B` (`< 14 m`) para repelerte hacia atrás.
- **Magnetic Pin y Magnetise:** Gasta 2+ barras con `R + X` y luego `X + A` para ejecutar el remate **Magnetic Pin**, y activa **Magnetise** (`R + Minus`) al llenar el medidor de tu forma actual (~80 s de mejora, `110%` multiplicador).

### Notas y Limitaciones Conocidas (v0.4.3)

- **Apuntado estilo Glaive:** El cursor `ZR` respeta la cámara en tercera persona y la inversión del stick derecho nativas.
- **Fallo visual conocido:** En `v0.4.3`, Magnet Spike aún presenta el fallo de atlas especular en efectos convertidos (su corrección reside en la rama `ms-balance-pass`).
- **Arma complementaria:** El paquete `v0.4.3` también incluye **Tonfa** en la página 3 de la forja junto a Magnet Spike.
