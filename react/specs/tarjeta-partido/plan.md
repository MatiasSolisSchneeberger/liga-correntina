# Plan: Tarjeta de resultado

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `react/src/components/TarjetaPartido.tsx`. Además, la integración mínima en `App.tsx` (la pide el README) y la clase `.ganador` en `estilos.css`.

## Enfoque
- Una función pura `calcularGanador(partido)` que devuelve `'local' | 'visitante' | 'empate' | 'pendiente'`, en el mismo archivo.
- Props: `partido` y `equipos`. El nombre se busca por id y, si no está, se usa el id.
- `App.tsx` arma `<ul aria-label="Partidos">` con un `<li key={id}>` por tarjeta.

## Estándares que aplican
- Componente ≤ 60 líneas, `import type`, `key` estable, sin estilos inline, HTML semántico (`article`, `strong`).
- Tests por texto o rol, no por clase CSS.

## Riesgos y casos borde
- Goles `null` y empates: no tienen que mostrar ganador.
