# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Implementado: cargar y consultar partidos

- `POST /partidos`: carga un resultado. Devuelve `201` con el partido y su `id`. Si los datos son inválidos devuelve `400`, y si el partido ya está cargado, `409`.
- `GET /equipos/{id}/partidos`: devuelve los partidos del equipo (de local y de visitante) ordenados por fecha. Si el equipo no existe devuelve `404`.
- Probar: `npm test`, `npm run e2e`, o `npm run dev` y luego `curl localhost:3000/equipos/alvear/partidos`.
- Spec: `specs/partidos/`.
