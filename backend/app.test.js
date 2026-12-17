import { test, describe, before, after } from 'node:test'
import assert from 'node:assert/strict'
import app from './app.js'

let server
let baseUrl

before(async () => {
  await new Promise((resolve, reject) => {
    server = app.listen(0, () => {
      const { port } = server.address()
      baseUrl = `http://127.0.0.1:${port}`
      resolve()
    })
    server.on('error', reject)
  })
})

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()))
  })
})

describe('Jobs API', () => {
  test('GET /api/jobs returns 200, array of jobs, and total count', async () => {
    const response = await fetch(`${baseUrl}/api/jobs?limit=5&offset=0`)
    assert.strictEqual(response.status, 200)

    const json = await response.json()
    assert.ok(Array.isArray(json.data))
    assert.ok(json.data.length <= 5)
    assert.ok(typeof json.total === 'number' && json.total >= json.data.length)
  })

  test('GET /api/jobs filters by technology', async () => {
    const tech = 'react'
    const response = await fetch(`${baseUrl}/api/jobs?technology=${tech}`)
    assert.strictEqual(response.status, 200)

    const json = await response.json()
    assert.ok(
      json.data.every((job) => job.data.technology.includes(tech)),
      `All jobs should include technology ${tech}`
    )
  })

  test('POST, GET, PATCH and DELETE lifecycle works end-to-end', async () => {
    const createRes = await fetch(`${baseUrl}/api/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        titulo: 'Junior Backend Developer',
        empresa: 'Test Corp',
        ubicacion: 'Remoto',
        descripcion: 'Trabajo con Node.js y Express.',
        data: {
          technology: ['nodejs', 'javascript'],
          modalidad: 'remoto',
          nivel: 'junior',
        },
      }),
    })
    assert.strictEqual(createRes.status, 201)
    const created = await createRes.json()
    assert.ok(created.id)

    const getRes = await fetch(`${baseUrl}/api/jobs/${created.id}`)
    assert.strictEqual(getRes.status, 200)
    const fetched = await getRes.json()
    assert.strictEqual(fetched.titulo, 'Junior Backend Developer')

    const patchRes = await fetch(`${baseUrl}/api/jobs/${created.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ubicacion: 'Lima' }),
    })
    assert.strictEqual(patchRes.status, 200)
    const patched = await patchRes.json()
    assert.strictEqual(patched.ubicacion, 'Lima')

    const deleteRes = await fetch(`${baseUrl}/api/jobs/${created.id}`, {
      method: 'DELETE',
    })
    assert.strictEqual(deleteRes.status, 204)

    const notFoundRes = await fetch(`${baseUrl}/api/jobs/${created.id}`)
    assert.strictEqual(notFoundRes.status, 404)
  })

  test('POST /api/jobs rejects invalid payloads with 400', async () => {
    const res = await fetch(`${baseUrl}/api/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo: 'ab' }),
    })
    assert.strictEqual(res.status, 400)
  })
})
