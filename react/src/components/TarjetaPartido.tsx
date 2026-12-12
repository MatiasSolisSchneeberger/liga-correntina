import type { Equipo, Partido } from '../types'

type Resultado = 'local' | 'visitante' | 'empate' | 'pendiente'

export function calcularResultado({ golesLocal, golesVisitante }: Partido): Resultado {
  if (golesLocal === null || golesVisitante === null) return 'pendiente'
  if (golesLocal === golesVisitante) return 'empate'
  return golesLocal > golesVisitante ? 'local' : 'visitante'
}

function buscarNombre(equipos: Equipo[], id: string): string {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

function NombreEquipo({ nombre, esGanador }: { nombre: string; esGanador: boolean }) {
  return esGanador ? <strong className="ganador">{nombre}</strong> : <span>{nombre}</span>
}

function textoEstado(resultado: Resultado, nombreGanador: string): string {
  if (resultado === 'pendiente') return 'Por jugar'
  if (resultado === 'empate') return 'Empate'
  return `Ganó ${nombreGanador}`
}

type Props = { partido: Partido; equipos: Equipo[] }

export function TarjetaPartido({ partido, equipos }: Props) {
  const resultado = calcularResultado(partido)
  const local = buscarNombre(equipos, partido.local)
  const visitante = buscarNombre(equipos, partido.visitante)
  const marcador =
    resultado === 'pendiente' ? 'vs' : `${partido.golesLocal} - ${partido.golesVisitante}`

  return (
    <article className="tarjeta-partido" aria-label={`${local} contra ${visitante}`}>
      <h2>Fecha {partido.fecha}</h2>
      <p>
        <NombreEquipo nombre={local} esGanador={resultado === 'local'} /> <span>{marcador}</span>{' '}
        <NombreEquipo nombre={visitante} esGanador={resultado === 'visitante'} />
      </p>
      <p>{textoEstado(resultado, resultado === 'local' ? local : visitante)}</p>
    </article>
  )
}
