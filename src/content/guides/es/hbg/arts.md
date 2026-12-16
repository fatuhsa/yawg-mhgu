---
title: "Heavy Bowgun — Hunter Arts"
docTitle: "Yet Another Weapon Guide - Heavy Bowgun"
weapon: "Heavy Bowgun"
weaponSlug: "hbg"
abbr: "HBG"
category: "Gunner"
weaponOrder: 13
section: "arts"
sectionLabel: "Hunter Arts"
sectionOrder: 3
locale: "es"
pages: 28
summary: "¡Presencia el poder puro de una Bowgun con Heavy Bowgun! ¡Usa Siege para disparar más rápido! ¡Haz volar a los monstruos con la fuerza de un cañón! Si quieres sentir el poder, ¡juega Heavy Bowgun!"
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/Awesomeosity/YAWGs"
---
## Hunter Arts

### Super Nova

Carga y luego dispara un tiro perforante especial que, tras una distancia fija, explota infligiendo daño fijo.

| HA Rank | Carga Necesaria | Daño Central | Daño de Roce |
| --- | --- | --- | --- |
| I | 420 (704 SP) | 40 + 40 * (weaponRaw / 100 * 0.75) | 36 + 36 * (weaponRaw / 100 * 0.75) |
| II | 500 (800 SP) | 40 + 40 * (weaponRaw / 100 * 1.5) | 15 + 15 * (weaponRaw / 100 * 1.5) |
| III | 830 (1196 SP) | 45 + 45 * (weaponRaw / 100 * 2) | 5 + 5 * (weaponRaw / 100 * 2) |

No explotará si el disparo golpea una superficie en pleno vuelo. Para calcular el daño, toma en cuenta el Raw de tu HBG así: asumiendo rango III y una HBG con 300 de Raw, reemplazamos la variable “weaponRaw” por 300. Así: 45 + 45 * (300 / 100 * 2). Haciendo la multiplicación de izquierda a derecha, obtenemos 45 + 45 * (3 * 2) => 45 + 45 * 6 => 45 + 270 => 315 de daño fijo si impacta en el centro. Para el roce, es 5 + 5 * (300 / 100 * 2) => 5 + 30 => 35 de daño fijo.

Realmente querrás golpear al monstruo con la explosión central en esta HA, de lo contrario vas a perder el tiempo siquiera cargando esta cosa. Funciona mejor contra monstruos grandes, como Gammoth.

### Guns Blazing

Dispara un cartucho al aire que te potencia. La velocidad de movimiento, el Recoil y el Reload Speed mejoran durante su efecto.

| HA Rank | Carga Necesaria | Duración |
| --- | --- | --- |
| I | 500 (800 SP) | 40 segundos |
| II | 750 (1100 SP) | 60 |
| III | 1000 (1400 SP) | 90 |

Sus efectos hacen que tu Reload Speed y Recoil pasen a ser V. Fast y Minimum -3, respectivamente.

Si tan solo no fuera tan jodidamente redundante. Si estás disparando tiros con Recoil, mejor ni los dispares. A menos que estés usando disparos Status. En cuyo caso, ¿por qué no estás usando God’s en su lugar?

### Gunpowder Infusion

Carga rápidamente un montón de pólvora en el cañón, lo que luego mejora tu daño durante cierta cantidad de disparos.

| HA Rank | Carga Necesaria | Disparos Potenciados |
| --- | --- | --- |
| I | 170 (404 SP) | 10 |
| II | 250 (500 SP) | 17 |
| III | 330 (596 SP) | 22 |

Esta es la mejor de las HA de HBG, ya que puedes seguir acumulando los efectos de los disparos y es un potenciador de daño sencillo. Si tan solo no existiera Mass Combiner para lolValor HBG.

### Void Piercer

Carga un pin gigante en la Bowgun y luego lo dispara a corta distancia.

| HA Rank | Carga Necesaria | Daño | Modificador de Stagger |
| --- | --- | --- | --- |
| I | 830 (1196 SP) | 90% | 1.1x |
| II | 1000 (1400 SP) | 120% | 1.15x |
| III | 1170 (1604 SP) | 170% | 1.2x |

Si tiene <name_not_found> acoplado, reduce el Recoil y te permite bloquear durante la duración de la HA. Inflige daño de tipo Cut basado en la hitzone de tipo Shot. Es buena. Si no fuera por la distancia literalmente cuerpo a cuerpo a la que tienes que acercarte siendo Gunner. Y encima siendo usuario de HBG.
