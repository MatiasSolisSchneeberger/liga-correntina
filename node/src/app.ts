import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

export type Partido = {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}

type DatosPartido = Omit<Partido, 'id'>

const CAMPOS_EQUIPO = ['local', 'visitante'] as const
const CAMPOS_NUMERICOS = ['fecha', 'golesLocal', 'golesVisitante'] as const
const GOLES_MINIMOS = 0

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

function existeEquipo(id: unknown): boolean {
  return equipos.some((equipo) => equipo.id === id)
}

function esEnteroValido(valor: unknown): boolean {
  return Number.isInteger(valor) && (valor as number) >= GOLES_MINIMOS
}

function validarPartido(body: Record<string, unknown>): string | undefined {
  const campoNumerico = CAMPOS_NUMERICOS.find((campo) => !esEnteroValido(body[campo]))
  if (campoNumerico) return `El campo ${campoNumerico} debe ser un entero mayor o igual a 0`
  const campoEquipo = CAMPOS_EQUIPO.find((campo) => !existeEquipo(body[campo]))
  if (campoEquipo) return `El campo ${campoEquipo} no es un equipo existente`
  if (body.local === body.visitante) return 'El campo visitante debe ser distinto del local'
  return undefined
}

function esDuplicado(datos: DatosPartido): boolean {
  return fixture.some(
    (p) => p.fecha === datos.fecha && p.local === datos.local && p.visitante === datos.visitante,
  )
}

function crearPartido(body: Record<string, unknown>): Partido {
  const id = Math.max(0, ...fixture.map((p) => p.id)) + 1
  const partido: Partido = {
    id,
    fecha: body.fecha as number,
    local: body.local as string,
    visitante: body.visitante as string,
    golesLocal: body.golesLocal as number,
    golesVisitante: body.golesVisitante as number,
  }
  fixture.push(partido)
  return partido
}

function buscarPartidosDeEquipo(id: string): Partido[] {
  return fixture
    .filter((p) => p.local === id || p.visitante === id)
    .sort((a, b) => a.fecha - b.fecha)
}

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.post('/partidos', (req, res) => {
  const body = (req.body ?? {}) as Record<string, unknown>
  const error = validarPartido(body)
  if (error) {
    res.status(400).json({ error })
    return
  }
  if (esDuplicado(body as DatosPartido)) {
    res.status(409).json({ error: 'El partido ya está cargado para esa fecha' })
    return
  }
  res.status(201).json(crearPartido(body))
})

app.get('/equipos/:id/partidos', (req, res) => {
  if (!existeEquipo(req.params.id)) {
    res.status(404).json({ error: 'El equipo id no existe' })
    return
  }
  res.json(buscarPartidosDeEquipo(req.params.id))
})
