---
title: "Tonfa — Hunter Arts y Skills"
docTitle: "MHGURecomp Magnet Spike + Tonfa (Community Mod) - Tonfa"
weapon: "Tonfa"
weaponSlug: "tonfa"
abbr: "Tonfa"
category: "Blademaster"
weaponOrder: 17
section: "arts"
sectionLabel: "Hunter Arts"
sectionOrder: 3
locale: "es"
pages: 0
summary: "Hunter Arts universales y skills de armadura de MHGU conectadas directamente al motor de skills de Tonfa (tf_skills.c)."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/403JT/MHGURecomp-Magnet-Spike"
isMod: true
---
## Hunter Arts

Al ser un port de *Monster Hunter Frontier*, **Tonfa** no añade Hunter Arts propias de Frontier y utiliza las **Hunter Arts universales de Blademaster** de MHGU:

### Hunter Arts Universales

- **Absolute Evasion:** Esquiva invulnerable instantánea que envaina las Tonfas de forma segura.
- **Absolute Readiness:** Esquiva invulnerable que mantiene el arma desenvainada y recupera **Sharpness**, muy útil ante el rápido desgaste por golpes múltiples.
- **Fortress Walls / Castle Walls / Hunter's Oasis:** Utilidad opcional según las ranuras de Hunter Art de tu estilo.

---

## Armor Skills Integradas (`tf_skills.c`)

`MHGURecomp-Magnet-Spike` conecta explícitamente IDs concretos de skills de armadura de MHGU en el motor de Tonfa (`porting/module/tf_skills.c`):

### Skills de Evasión, Resistencia y Aire

- **Evasion +1 / +2:** Añade `+4` (`+1`) o `+6` (`+2`) ticks extra de invulnerabilidad (`-3` ticks con Evasion negativa).
- **Constitution +1 / +2:** Reduce el coste de resistencia de Tonfa a `0.75x` (`+1`) o `0.5x` (`+2`).
- **Bubbly Dance:** Con estado de burbuja activo, suma `+1` de Evasion y `+1` de Constitution (con tope en `+2`).
- **Marathon Runner:** Reduce a la mitad (`0.5x`) el gasto de resistencia al esprintar.
- **Evade Extender:** Conectado a la lógica de distancia en Steps y desenfundes elegibles.
- **Airborne:** Aumenta los ticks de ventana en rebotes aéreos (`+4` normal, `+2` Air EX).

### Skills de Carga, Guardia y Utilidad

- **Focus:** Acelera la carga de Tonfa a `1.25x` (`0.833x` con Fast Charge negativo).
- **Razor Sharp:** Reduce a la mitad la pérdida de sharpness en combos rápidos (junto con **Mind's Eye** para evitar rebotes).
- **Guard +1 / +2:** Mejora directamente los niveles de Guard Point (`tf_skill_gp`), permitiendo que más animaciones con GP bloqueen golpes pesados.
- **Artillery Novice / Expert:** Consultada en `tf_skills_read` para interacciones explosivas.
- **DPS Blademaster Estándar:** **Weakness Exploit**, **Critical Boost**, **Critical Eye** y **Challenger +2** siguen siendo esenciales junto a **Razor Sharp**.
