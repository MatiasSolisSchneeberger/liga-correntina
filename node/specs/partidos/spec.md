# Cargar y consultar partidos

**Módulo:** node
**Estado:** implementada

## Problema
Hoy no se pueden cargar resultados ni ver los partidos de un equipo.

## Decisiones
- `POST /partidos`: valida que estén todos los campos, que los goles sean enteros ≥ 0, que los equipos existan y que local ≠ visitante. Si algo falla → `400` `{ error }`, con el campo que falló.
- El `id` lo asigna el servidor (máximo actual + 1). Si viene en el body, se ignora. Responde `201` con el partido.
- Si ya hay un partido con la misma fecha, local y visitante → `409`.
- `GET /equipos/{id}/partidos`: devuelve los partidos donde el equipo juega de local o de visitante, ordenados por `fecha` de menor a mayor. Si el equipo no tiene partidos → `[]`. Si el equipo no existe → `404`.
- Supuesto: por el límite de 4 criterios, el `404` del GET y las otras validaciones del `400` se implementan, pero no tienen un test propio (el test de CA-2 usa un equipo inexistente).

## Historias de usuario
| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | organizador de la liga | cargar un resultado y verlo en los partidos del equipo | llevar el registro de la liga |

## Criterios de aceptación
| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido válido | hago `POST /partidos` | `201` con el partido y un `id` nuevo |
| CA-2 | HU-1 | un partido con un equipo que no existe | hago `POST /partidos` | `400` con un `error` que nombra el campo |
| CA-3 | HU-1 | un partido ya cargado (misma fecha, local y visitante) | lo vuelvo a enviar | `409` con `error` |
| CA-4 | HU-1 | un equipo que juega de local y de visitante | hago `GET /equipos/{id}/partidos` | `200` con todos sus partidos, ordenados por fecha |

## Fuera de alcance
- Editar o borrar partidos, tabla de posiciones, guardar en disco.
