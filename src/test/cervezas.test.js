import request from 'supertest'
import { app } from '../app.js'
import mongoose from 'mongoose'
import { initDatabase } from '../db/init.js'

describe('Pruebas CRUD Cervezas', () => {
  // Conectar a la base de datos antes de empezar los tests
  beforeAll(async () => {
    await initDatabase()
  })

  // Cerrar la conexión después de terminar para que Jest no se quede trabado
  afterAll(async () => {
    await mongoose.connection.close()
  })

  test('Debería crear una cerveza y retornar 201', async () => {
    const res = await request(app).post('/cervezas').send({
      nombre: 'Test Cerveza',
      estilo: 'Prueba',
      abv: 5,
      precio: 50,
      stock: 10,
      origen: 'Dolores',
    })

    expect(res.statusCode).toBe(201)
    expect(res.body.nombre).toBe('Test Cerveza')
  }, 10000)
})
