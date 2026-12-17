---
title: "Magnet Spike — Estilos y Controles"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Magnet Spike"
weapon: "Magnet Spike"
weaponSlug: "ms"
abbr: "MS"
category: "Blademaster"
weaponOrder: 16
section: "styles"
sectionLabel: "Estilos y Controles"
sectionOrder: 2
locale: "es"
pages: 0
summary: "Controles de las formas Cutting e Impact, Magnetic Marker/Pin, apuntado estilo Glaive y compatibilidad con Hunting Styles."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Controles y Resumen de Estilos

Todos los controles siguientes usan las **etiquetas de botones de Nintendo Switch** (`+` = pulsar juntos, `→` = siguiente entrada) según `CONTROLS.md` (`v0.4.3`).

- **Desenvainar quieto:** `X` envainado (siempre entra en forma **Cutting**; envainar con `Y` también reinicia a Cutting).
- **Desenvaine en movimiento:** Mover + `X` envainado.
- **Desenvaine a Impact Guard:** Mantén `R` + `X + A` envainado (entra en Impact Guard y termina en posición neutra Impact).
- **Envainar:** `Y` desenvainado fuera de combo.
- **Evasión normal / rodando en esprint:** `B` (sin apuntar ni mantener `R`); envainado, mantén `R` + movimiento y pulsa `B` para rodar esprintando.
- **Cambio de forma / Transform Attack:** `Minus` en neutro desenvainado, o `Minus` en la ventana posterior a un ataque horizontal.
- **Ataque aéreo:** `X` durante un salto (corte descendente Cutting o golpes en caída Impact).

### Cutting Form (Community Mod)

La forma Cutting destaca por sus combos amplios verticales y horizontales, evasiones reposicionantes y contraataques de guardia.

- `X` → `X` → `X` - Ruta vertical completa (Vertical 1 → Upslash → Vertical 2; o `X + A` para Upslash)
- `A` → `A` → `A` - Ruta horizontal completa (Horizontal 1 → 2 → 3)
- `X + A` (tras Vertical 2 u Horizontal 3) - Finishing Slash (golpe magnetizado extra al finalizar el tajo)
- `R + X` - Magnetic Double Slash
- `R + X + A` (desde neutro) - Salto Magnetic Assault
- `R + B` - Retreat Slash
- `R + Y` o `R + A` - Magnetic Evasion (dos variantes; continúa con `X` para Evasion Upslash)
- **Mantener R** + `ZR` (justo antes del impacto) - Timed Guard Counter (continuación con `X` o `X + A`)

### Impact Form (Community Mod)

La forma Impact prioriza golpes contundentes pesados, acumulación de KO en la cabeza y ataques cargados de alto daño.

- `X` / `X + A` (desde neutro) - Down Swipe / Suplex
- `A` → `A` → `A` (quieto; mantén el 3.er `A`) - Triple Strike / Charged Strike (suelta al destello/sonido de carga)
- **Caminando** `A` → `A` → `A` → `X + A` → `X + A` - Cadena Walking Overhead / Horizontal
- `R + X` / `R + X + A` - Magnetic Double Swipe / Magnetic Assault
- `R + Y` / `R + A` / `R + B` (sigue con `X` o `A`) - Magnetic Evasion y Magnetic Shock
- **Mantener R** + `ZR` (antes del impacto) - Timed Guard y Guard Assault (continuación `X` o `X + A`)

### Magnet & Pin Mechanics (Community Mod)

Los medidores magnéticos funcionan en **ambas** formas (Cutting e Impact):

- **Mantener ZR** (sin `R`) - Apunta con el stick derecho usando el cursor rosa nativo de Insect Glaive (usa la configuración normal de cámara; suelta `ZR` para ocultar)
- `ZR + A` (apuntando a un monstruo grande) - Dispara el Magnetic Marker
- `ZR + X` (`14–40 m`, 1 barra + resistencia) - Atracción magnética hacia el marcador (`X` en vuelo ataca; `B` cancela)
- `ZR + B` (`< 14 m`, 1 barra) - Repulsión magnética lejos del marcador
- `R + X` (suelta `X` manteniendo `R`), luego `X + A` (2+ barras) - Magnetic Pin & Finisher (pulsa rápido `X` / `A` durante el agarre)
- `R + Minus` (con el medidor de la forma actual lleno) - **Magnetise** (mejora de ~80 s; multiplicador de balance `110%`)

### MHGU Hunting Styles (Community Mod)

> **Nota de Compatibilidad de Styles:** A diferencia de las armas vanilla que modifican su moveset por estilo, el port de Magnet Spike conserva su kit Cutting/Impact y apuntado `ZR` en **los 6 Hunting Styles** (`Guild`, `Striker`, `Aerial`, `Adept`, `Valor`, `Alchemy` verificados en `exercise_glaive_aim_styles.py`).

- **Guild Style:** Estilo base de referencia verificado en todas las pruebas de corrección de animaciones y apuntado/pin.
- **Striker / Alchemy / Aerial / Adept / Valor:** Soportados por los hooks de `v0.4.3` sin bloqueos por estilo; las reglas generales de MHGU (como la cantidad de ranuras de Hunter Art) siguen la base del cazador.
