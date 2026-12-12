# Plan: Cargar y consultar partidos

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `node/src/app.ts`

## Enfoque
- Los dos endpoints van en `app.ts` (son 3 endpoints en total).
- Funciones chicas de lógica: `validarPartido` (devuelve el mensaje de error o nada), `esDuplicado`, `crearPartido` y `buscarPartidosDeEquipo`.
- Los handlers solo validan, llaman a la lógica y responden. Se guarda en el `fixture` en memoria.

## Estándares que aplican
- Handler ≤ 15 líneas, función ≤ 20 líneas, archivo ≤ 150 líneas. Sin `any`.
- Status 201/400/404/409, error `{ error }` en español con el campo; `"2"` como gol es inválido.

## Riesgos y casos borde
- Los tests comparten el `fixture` en memoria: cada test usa una fecha propia para no chocar con los otros.
