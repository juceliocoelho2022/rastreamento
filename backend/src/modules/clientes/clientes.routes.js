const { Router } = require('express');
const { z } = require('zod');
const { validateBody } = require('../../middleware/validate');
const { HttpError } = require('../../middleware/errorHandler');
const { requireAuth } = require('../../middleware/auth');
const clientesRepo = require('./clientes.repo');

const router = Router();
router.use(requireAuth);

const clienteSchema = z.object({
  nome: z.string().trim().min(2, 'nome é obrigatório'),
  email: z.string().trim().toLowerCase().email('email inválido'),
  celular: z.string().trim().optional(),
  cidade: z.string().trim().optional(),
});

router.get('/', (req, res) => {
  res.json({ clientes: clientesRepo.list() });
});

router.post('/', validateBody(clienteSchema), (req, res) => {
  res.status(201).json({ cliente: clientesRepo.create(req.body) });
});

router.put('/:id', validateBody(clienteSchema), (req, res) => {
  if (!clientesRepo.findById(req.params.id)) throw new HttpError(404, 'Cliente não encontrado');
  res.json({ cliente: clientesRepo.update(req.params.id, req.body) });
});

router.delete('/:id', (req, res) => {
  if (!clientesRepo.findById(req.params.id)) throw new HttpError(404, 'Cliente não encontrado');
  clientesRepo.remove(req.params.id);
  res.status(204).end();
});

module.exports = router;
