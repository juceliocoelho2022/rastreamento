const { Router } = require('express');
const { z } = require('zod');
const { validateQuery } = require('../../middleware/validate');
const fretesRepo = require('./fretes.repo');

const router = Router();

const querySchema = z.object({
  origem: z.string().trim().toUpperCase().length(2).optional(),
  destino: z.string().trim().toUpperCase().length(2).optional(),
});

// Substitui o fetch estático de frontend/js/frete.json por uma consulta real
// à tabela `fretes` (semeada uma vez a partir do mesmo dataset original).
router.get('/', validateQuery(querySchema), (req, res) => {
  res.json({ fretes: fretesRepo.buscar(req.query) });
});

module.exports = router;
