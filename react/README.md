# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Implementado: tarjeta de resultado

- `TarjetaPartido` muestra cada partido con "Fecha N", los nombres y los goles. El ganador aparece en negrita, con el texto "Ganó X". Si es empate dice "Empate", y si no se jugó, "vs" y "Por jugar".
- La portada (`App.tsx`) lista los 12 partidos debajo de los equipos.
- Probar: `npm test`, `npm run e2e` (el puerto 5173 tiene que estar libre) o `npm run dev`.
- Spec: `specs/tarjeta-partido/`.
