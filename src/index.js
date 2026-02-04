import dotenv from 'dotenv'
dotenv.config()

import { app } from './app.js'
import { initDatabase } from './db/init.js'

async function main() {
  try {
    // Intentar conectar a la base de datos primero
    await initDatabase()

    // Definir el puerto (usa el del .env o el 3000 por defecto)
    const PORT = process.env.PORT || 3000

    // Iniciar el servidor
    app.listen(PORT, () => {
      console.log('Servidor corriendo en el puerto: ' + PORT)
    })
  } catch (err) {
    // Si algo falla, mostrar el error y detener el proceso
    console.error('Error al iniciar el servidor: ', err)
    process.exit(1)
  }
}

main()
