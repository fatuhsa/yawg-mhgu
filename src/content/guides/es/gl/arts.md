---
title: "Gunlance — Hunter Arts"
docTitle: "Yet Another Weapon Guide - Gunlance"
weapon: "Gunlance"
weaponSlug: "gl"
abbr: "GL"
category: "Blademaster"
weaponOrder: 8
section: "arts"
sectionLabel: "Hunter Arts"
sectionOrder: 3
locale: "es"
pages: 24
summary: "Lanza pesada que mezcla estocadas, shelling y Wyvern's Fire."
styles: ["Guild", "Striker", "Aerial", "Adept", "Valor", "Alchemy"]
sourceRepo: "https://github.com/Awesomeosity/YAWGs"
---
## Hunter Arts

### Dragon Blast

Carga y luego, mientras hace Guard, desata una poderosa explosión al frente que inflige múltiples golpes de Fixed damage.

| Rango de HA | Carga Necesaria | Daño Total | Tiempo de Carga |
| --- | --- | --- | --- |
| I | 830 (1196 SP) | 48 * (1 + weaponRaw * 0.7 / 100) + 3 * (10 * (1 + weaponRaw * 0.7 / 100)) | 3 segundos |
| II | 1000 (1400 SP) | 49 * (1 + weaponRaw * 0.7 / 100) + 6 * (10 * (1 + weaponRaw * 0.7 / 100)) | 2 segundos |
| III | 1250 (1700 SP) | 49 * (1 + weaponRaw * 0.7 / 100) + 9 * (10 * (1 + weaponRaw * 0.7 / 100)) | 1 segundo |

Ten en cuenta que el daño infligido es fijo en su totalidad; en otras palabras, ignora las Hitzones. Aquí tienes un breve ejemplo de cómo calcular este Fixed damage: supongamos que tienes una Gunlance con 300 de Raw. Esta HA ignora todos los modificadores multiplicativos de Raw. Así que, para el golpe inicial de Dragon Blast III, infligirías 49 * (1 + 300 * 0.7 / 100) => 49 * (1 + 210 / 100) => 49 * (1 + 2.1) => 49 * 3.1 = 151.9. Monster Hunter redondea el daño hacia abajo, así que harías 151 con la explosión inicial. Haz lo mismo para los golpes siguientes: 10 * (1 + 300 * 0.7 / 100) = 10 * 3.1 = 31. 31 * 9 = 279 por los golpes siguientes.

Dragon Blast está... aceptable. Es mucho Fixed damage en poco tiempo, pero puedes prescindir de esta HA. El Guard Point asociado a toda la duración de la HA también está bien... pero si realmente estás intentando hacer Guard Point con esta HA, algo estás haciendo mal.

### Blast Dash

Apunta tu Gunlance detrás de ti y luego dispara, lanzándote hacia adelante cierta distancia. Después de esta HA, puedes ejecutar un Slam, tras el cual puedes ejecutar un Full Burst. Esto es posible sin importar el estilo.

| Rango de HA | Carga Necesaria |
| --- | --- |
| I | 250 (500 SP) |
| II | 290 (548 SP) |
| III | 330 (596 SP) |

La distancia recorrida aumenta con el rango. El Slam inflige dos golpes de (24% + 50%) = 74% damage. El rango III te permite realizar el Slam en el aire, en lugar de hacerlo después de aterrizar en el suelo. Esta HA se puede usar tengas o no tengas Shells cargadas, pero el Full Burst posterior que puedes ejecutar requiere que tengas Shells cargadas antes de usar la HA.

Blast Dash le da a Gunlance una forma de movilidad, lo cual se agradece enormemente. Sin embargo, no termina de justificar su uso porque las HAs genéricas Absolute Evasion y Absolute Readiness son mucho mejores y más útiles con más frecuencia. Aun así, puedes considerar usarla en estilos con 3 ranuras de HA.

### Dragon Breath

Carga la Gunlance con calor durante una animación corta, tras lo cual sube la Heat Gauge hasta el máximo absoluto y la fija. Las Shells también infligen daño adicional.

| Rango de HA | Carga Necesaria | Duración |
| --- | --- | --- |
| I | 1080 (1496 SP) | 60 segundos |
| II | 1170 (1604 SP) | 120 segundos |
| III | 1250 (1700 SP) | 180 segundos |

Debido a que Dragon’s Breath fija la Heat Gauge, no se puede usar Wyvernsfire mientras esta HA esté activa, sin importar el estilo. Las Shells infligen +10 de Fixed damage y +10 de Fire damage.

Dragon’s Breath te permite ignorar la Heat Gauge, lo cual es una bendición. La Heat Gauge fue en general un nerf al estilo de juego de Gunlance, obligándote a usar las decepcionantes Shells para potenciar el daño de tus Thrusts. Es más, con la implementación de la Heat Gauge, Capcom actuó de forma cobarde respecto a Gunlance y volvió a nerfear los Motion Values... otra vez. Tampoco lo entiendo. En fin, llévala porque supone un aumento nada despreciable para tu daño, al menos en estilos con 3 ranuras de HA.

### AA Flare

Ejecuta un Full Burst hacia arriba y luego, si la Heat Gauge no está fijada actualmente, dispara un Wyvernsfire después, fijando la Heat Gauge. Luego, realiza un Reload con un Guard Point. Si no tienes todos los disparos cargados al inicio de la HA, realizarás un Reload con Guard Point antes.

| Rango de HA | Carga Necesaria | Cooldown de Wyvernsfire | Modificador de Daño |
| --- | --- | --- | --- |
| I | 400 (680 SP) | 80 segundos | 1.0x |
| II | 460 (752 SP) | 60 segundos | 1.05x |
| III | 520 (824 SP) | 30 segundos | 1.1x |

El Modificador de Daño se multiplica por encima del modificador de Full Burst del tipo de Shell. El calor perdido con el Wyvernsfire se reduce con cada rango de la HA. El Full Burst añade calor, pero no puede causar Overheat a tu Gunlance. Si golpea a un monstruo en el aire, inflige 3x de daño de Stagger.

AA Flare es básicamente una versión más rápida de Dragon Blast, que además apunta hacia arriba. Es algo decepcionante por cómo funciona el Shelling en este juego y porque no escala con Raw en absoluto, pero... si usas Normal, ¿está bien? Además tarda un buen rato en ejecutarse y probablemente tampoco vayas a derribar monstruos con esta HA... a menos que se queden quietos en el aire durante mucho tiempo, lo cual no va a pasar mucho.
