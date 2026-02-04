import { Router } from 'express'
import { CervezaService } from '../services/cervezas.js'

const router = Router()

router.get('/', async (req, res) => {
  const cervezas = await CervezaService.listar()
  res.json(cervezas)
})

router.get('/buscar', async (req, res) => {
  const { estilo } = req.query
  const filtradas = await CervezaService.buscarPorEstilo(estilo)
  res.json(filtradas)
})

router.post('/', async (req, res) => {
  const nueva = await CervezaService.crear(req.body)
  res.status(201).json(nueva)
})

router.put('/:id', async (req, res) => {
  const actualizada = await CervezaService.actualizar(req.params.id, req.body)
  res.json(actualizada)
})

router.delete('/:id', async (req, res) => {
  await CervezaService.eliminar(req.params.id)
  res.status(204).send()
})

export default router
