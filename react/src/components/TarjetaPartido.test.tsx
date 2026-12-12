import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Equipo, Partido } from '../types'
import { TarjetaPartido } from './TarjetaPartido'

const equipos: Equipo[] = [
  { id: 'camba-cua', nombre: 'Camba Cuá FC' },
  { id: 'river', nombre: 'River Plate' },
]

const base: Partido = { id: 1, fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1 }

describe('TarjetaPartido', () => {
  it('CA-1: muestra la fecha, los nombres completos y los goles', () => {
    render(<TarjetaPartido partido={base} equipos={equipos} />)

    expect(screen.getByText('Fecha 1')).toBeInTheDocument()
    expect(screen.getByText('Camba Cuá FC')).toBeInTheDocument()
    expect(screen.getByText('River Plate')).toBeInTheDocument()
    expect(screen.getByText('2 - 1')).toBeInTheDocument()
  })

  it('CA-2: con ganador muestra "Ganó" y su nombre en negrita', () => {
    render(<TarjetaPartido partido={{ ...base, golesLocal: 0, golesVisitante: 3 }} equipos={equipos} />)

    expect(screen.getByText('Ganó River Plate')).toBeInTheDocument()
    expect(screen.getByText('River Plate').tagName).toBe('STRONG')
  })

  it('CA-3: en un empate muestra "Empate" y no hay ganador', () => {
    render(<TarjetaPartido partido={{ ...base, golesLocal: 1, golesVisitante: 1 }} equipos={equipos} />)

    expect(screen.getByText('Empate')).toBeInTheDocument()
    expect(screen.queryByText(/Ganó/)).not.toBeInTheDocument()
  })

  it('CA-4: sin jugar muestra "vs" y "Por jugar", sin ganador', () => {
    render(<TarjetaPartido partido={{ ...base, golesLocal: null, golesVisitante: null }} equipos={equipos} />)

    expect(screen.getByText('vs')).toBeInTheDocument()
    expect(screen.getByText('Por jugar')).toBeInTheDocument()
    expect(screen.queryByText(/Ganó/)).not.toBeInTheDocument()
  })
})
