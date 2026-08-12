const { Router } = require('express');
const { z } = require('zod');
const { requireAuth } = require('../../middleware/auth');
const { validateBody } = require('../../middleware/validate');
const usersRepo = require('./users.repo');

const router = Router();

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: usersRepo.findById(req.user.id) });
});

const updateMeSchema = z.object({
  name: z.string().trim().min(2, 'nome deve ter ao menos 2 caracteres'),
});

router.patch('/me', requireAuth, validateBody(updateMeSchema), (req, res) => {
  const user = usersRepo.updateName(req.user.id, req.body.name);
  res.json({ user });
});

module.exports = router;
