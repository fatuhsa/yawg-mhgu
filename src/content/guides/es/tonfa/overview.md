---
title: "Tonfa — Resumen"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Tonfa"
weapon: "Tonfa"
weaponSlug: "tonfa"
abbr: "Tonfa"
category: "Blademaster"
weaponOrder: 17
section: "overview"
sectionLabel: "Resumen"
sectionOrder: 1
locale: "es"
pages: 0
summary: "Mod comunitario que lleva las Tonfa de Frontier (modos Short/Long, EX Evade, Aerial Bounce, Ryuki y Sengoku Kenbu) a MHGURecomp."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Intro

> **Nota de Mod Comunitario:** **Tonfa** **no** forma parte de MHGU vanilla. Esta guía documenta el mod *open-source* [**MHGURecomp-Magnet-Spike**](https://github.com/403JT/MHGURecomp-Magnet-Spike) (`v0.4.3`) de **403JT**, diseñado para **MHGU 1.4.0** en **Windows x64 MHGURecomp 0.18.0**.

Exclusivas originalmente de *Monster Hunter Frontier G/Z*, las **Tonfa** son un arma Blademaster doble de daño contundente con modos **Short** y **Long**, rebotes aéreos continuos sobre monstruos, Guard Points, **EX Evade**, remates **Ryuki** y **Sengoku Kenbu**.

### Alcance y Compatibilidad del Mod

- **Entorno objetivo:** **Windows x64 MHGURecomp 0.18.0** oficial con el cargador `mods/Magnet-Spike/` (`exefs` + `romfs`) y **MHGU 1.4.0** (`0100770008DD8000`).
- **Categoría en la forja:** Aparece como la **16.ª categoría** en la página 3 de armas junto a Magnet Spike (`type 25`, **124** familias activas; `80` familias que requieren el segundo banco de animaciones de Frontier permanecen desactivadas).
- **Estado multijugador:** El multijugador y la pantalla dividida no se han probado en `v0.4.3`; los modos Short/Long, los medidores EX/Combo, Ryuki y Kaihou no se sincronizan con jugadores remotos, y los clientes vanilla no pueden cargar cazadores con Tonfa.
- **Advertencia de guardado:** MHGU 1.4.0 vanilla no puede leer filas de Tonfa (`type 25`). Haz siempre copia de seguridad de `%APPDATA%\MHGURecomp\save\` antes de instalar y sigue la desinstalación segura antes de quitar el mod.

## De un Vistazo

### ¿Cómo se Juega Tonfa?

- **Alterna Short y Long Mode:** Pulsa `R + A` para **Short Mode** (carga `1.2x` más rápida, `+4%` ataque, combos ágiles de corto alcance) o `R + X` para **Long Mode** (`+11%` ataque, `+1 KO` por golpe, mayor alcance y cargas extendidas).
- **Gestiona los Dos Medidores:**
  - **Fila Azul Superior — Medidor EX (Dodge):** Se gasta en **EX Evade** (`ZR` + stick), **EX-Armed Charge Release** (`Mantener X` y `R`) y **Sengoku Kenbu** (`R + X + A`). No se pierde al expirar el temporizador.
  - **Fila Roja/Amarilla Inferior — Medidor Combo:** Se llena al golpear otorgando `+4%` ataque por barra (hasta `+20%` con 5 barras) y `+5%` de acumulación Ryuki por barra; se vacía cuando termina el anillo del temporizador.
- **Combate Aéreo con Rebote:** Salta con `R + B` y encadena `X → X → X` para rebotar sobre el monstruo (daño contundente sin acumulación de monta).
- **Detona Ryuki:** Acumula impactos Ryuki y pulsa `X + A` (suelo o aire) para **Ryuki Finisher**, o ejecuta `R + X + A` para **Sengoku Kenbu → Kaihou**.

### Limitaciones Conocidas en v0.4.3

- **Sonido:** Los ataques de Tonfa solo reproducen efectos del arma; aún faltan voces, pasos, ruido de armadura y SE de sistema.
- **Gráficos y movimientos:** El esprint con doble toque desenvainado está desactivado, las auras de mano no se han visto en partida, faltan los visuales/mecánicas de proc Head/Body/Tail de Ryuki, 27 animaciones de malla están congeladas en su primer fotograma, y Charge / EX release / aerial ki blast no se han verificado en vivo como movimientos completos.
- **Estelas y efectos:** `v0.4.3` añade estelas de tajo gris claro en 88 arcos (41 slots), efectos de carga/detonación Ryuki y corrige el fallo de color especular en 19 materiales.
