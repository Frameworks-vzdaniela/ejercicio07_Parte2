import { Schema, model } from 'mongoose'

const cervezaSchema = new Schema(
  {
    nombre: { type: String, required: true },
    estilo: { type: String, required: true },
    abv: { type: Number, required: true },
    precio: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    origen: { type: String, default: 'Dolores Hidalgo' },
  },
  { timestamps: true },
)

export const Cerveza = model('Cerveza', cervezaSchema)
