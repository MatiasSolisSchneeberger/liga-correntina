import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

// Cada test usa una fecha propia: el fixture en memoria es compartido.
describe('POST /partidos', () => {
  it('CA-1: un partido válido devuelve 201 con el partido y un id nuevo', async () => {
    const partido = { fecha: 10, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1 }

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject(partido)
    expect(res.body.id).toBeGreaterThan(12)
  })

  it('CA-2: un equipo que no existe devuelve 400 con el campo que falló', async () => {
    const partido = { fecha: 11, local: 'inexistente', visitante: 'river', golesLocal: 0, golesVisitante: 0 }

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(400)
    expect(res.body.error).toContain('local')
  })

  it('CA-3: un partido ya cargado devuelve 409', async () => {
    const partido = { fecha: 12, local: 'mandiyu', visitante: 'sportivo', golesLocal: 1, golesVisitante: 1 }
    await request(app).post('/partidos').send(partido)

    const res = await request(app).post('/partidos').send(partido)

    expect(res.status).toBe(409)
    expect(res.body).toHaveProperty('error')
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-4: devuelve 200 con los partidos de local y visitante, ordenados por fecha', async () => {
    const res = await request(app).get('/equipos/alvear/partidos')

    expect(res.status).toBe(200)
    expect(res.body.map((p: { id: number }) => p.id)).toEqual([3, 7, 11])
    expect(res.body[0]).toEqual({
      id: 3, fecha: 1, local: 'boca-unidos', visitante: 'alvear', golesLocal: 3, golesVisitante: 0,
    })
  })
})
