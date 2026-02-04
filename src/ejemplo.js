import { initDatabase } from './db/init.js'
import { CervezaService } from './services/cervezas.js'
import mongoose from 'mongoose'

async function probarTodo() {
  try {
    await initDatabase()

    // 1. AGREGAR (Incluyendo la 6ta característica: origen)
    const nueva = await CervezaService.crear({
      nombre: 'Tlali Ipa',
      estilo: 'IPA',
      abv: 6.5,
      precio: 95,
      stock: 100,
      origen: 'Dolores Hidalgo', // Se añade la característica faltante
    })
    console.log('1. Agregada:', nueva.nombre)

    // 2. LISTAR Y ORDENAR
    const lista = await CervezaService.listar()
    console.log(
      '2. Lista ordenada:',
      lista.map((c) => c.nombre),
    )

    // 3. BUSCAR POR PARÁMETRO
    const buscadas = await CervezaService.buscarPorEstilo('IPA')
    console.log('3. Busqueda (IPA):', buscadas.length, 'encontradas')

    // 4. MODIFICAR
    const editada = await CervezaService.actualizar(nueva._id, { precio: 105 })
    console.log('4. Modificada (nuevo precio):', editada.precio)

    // 5. ELIMINAR
    await CervezaService.eliminar(nueva._id)
    console.log('5. Eliminada con éxito')
  } catch (error) {
    console.error('Error en la ejecución del script:', error)
  } finally {
    // Cerrar conexión siempre al final
    await mongoose.connection.close()
  }
}

probarTodo()
