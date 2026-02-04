import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'

// Importante: Incluir la extensión .js
import postsRoutes from './routes/cervezas.js'

const app = express()

// Middlewares
app.use(cors())
app.use(bodyParser.json())

// Conexión de rutas
// Cualquier petición a /cervezas será manejada por postsRoutes
app.use('/cervezas', postsRoutes)

// Ruta base para verificar que el servidor vive
app.get('/', (req, res) => {
  res.send('Hola desde Express! El servidor está activo.')
})

export { app }
