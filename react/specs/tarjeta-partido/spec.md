# Tarjeta de resultado

**Módulo:** react
**Estado:** implementada

## Problema
Hoy la portada no muestra los partidos ni quién ganó cada uno.

## Decisiones
- Cada partido se muestra en un `article` con "Fecha N", los nombres completos de los equipos y los goles.
- Ganador: su nombre va en negrita (`<strong>`, clase `ganador`) y aparece el texto visible "Ganó <nombre>", así no depende solo del estilo.
- Empate: no se resalta a nadie y aparece el texto "Empate".
- Sin jugar (goles `null`): en lugar del resultado aparece "vs", más la leyenda "Por jugar", sin ganador.
- `App.tsx` muestra los 12 partidos debajo de los equipos, en una lista con `aria-label="Partidos"`, en el orden del JSON.
- Supuesto: si un equipo no está en `equipos.json`, se muestra su id (sin test propio, por el límite de 4 criterios).

## Historias de usuario
| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha | ver cada partido en una tarjeta y notar quién ganó | seguir los resultados de la liga |

## Criterios de aceptación
| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido jugado | se muestra su tarjeta | se ven "Fecha N", los nombres completos y los goles |
| CA-2 | HU-1 | un partido con ganador | se muestra su tarjeta | se ve "Ganó <nombre>" y el nombre del ganador en negrita |
| CA-3 | HU-1 | un empate | se muestra su tarjeta | se ve "Empate" y no hay ganador |
| CA-4 | HU-1 | un partido sin jugar | se muestra su tarjeta | se ven "vs" y "Por jugar", y no hay ganador |

## Fuera de alcance
- Filtros, cargar resultados, tabla de posiciones y estilos elaborados.
