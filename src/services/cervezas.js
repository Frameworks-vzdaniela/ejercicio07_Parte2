import { Cerveza } from '../db/models/cerveza.js'

export const CervezaService = {
  // LISTAR y ORDENAR por nombre (A-Z)
  listar: async () => await Cerveza.find().sort({ nombre: 1 }),

  // BUSCAR POR PARÁMETRO (con RegExp para que sea flexible)
  buscarPorEstilo: async (estilo) =>
    await Cerveza.find({ estilo: new RegExp(estilo, 'i') }),

  // AGREGAR
  crear: async (datos) => {
    const nueva = new Cerveza(datos)
    return await nueva.save()
  },

  // MODIFICAR
  actualizar: async (id, datos) => {
    return await Cerveza.findByIdAndUpdate(id, datos, { new: true })
  },

  // ELIMINAR
  eliminar: async (id) => await Cerveza.findByIdAndDelete(id),
}
