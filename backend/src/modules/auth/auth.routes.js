const { Router } = require('express');
const { z } = require('zod');
const { validateBody } = require('../../middleware/validate');
const { HttpError } = require('../../middleware/errorHandler');
const { signToken, setAuthCookie, clearAuthCookie, requireAuth } = require('../../middleware/auth');
const authService = require('./auth.service');

const router = Router();

const registerSchema = z.object({
  name: z.string().trim().min(2, 'nome deve ter ao menos 2 caracteres'),
  email: z.string().trim().toLowerCase().email('email inválido'),
  password: z.string().min(6, 'senha deve ter ao menos 6 caracteres'),
});

router.post('/register', validateBody(registerSchema), async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (authService.findByEmail(email)) {
      throw new HttpError(409, 'Já existe uma conta com este email');
    }
    const user = await authService.createUser({ name, email, password });
    const token = signToken(user);
    setAuthCookie(res, token);
    res.status(201).json({ user });
  } catch (err) {
    next(err);
  }
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('email inválido'),
  password: z.string().min(1, 'senha é obrigatória'),
});

router.post('/login', validateBody(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = authService.findByEmail(email);
    if (!user || !(await authService.verifyPassword(user, password))) {
      throw new HttpError(401, 'Email ou senha incorretos');
    }
    const token = signToken(user);
    setAuthCookie(res, token);
    res.json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (req, res) => {
  clearAuthCookie(res);
  res.status(204).end();
});

router.get('/me', requireAuth, (req, res) => {
  const user = authService.findById(req.user.id);
  if (!user) {
    // Token válido mas aponta para um usuário que não existe mais (ex: conta
    // removida) — trata como sessão inválida em vez de erro genérico, e
    // limpa o cookie para não continuar sendo reenviado a cada requisição.
    clearAuthCookie(res);
    return res.status(401).json({ erro: 'Sessão inválida' });
  }
  res.json({ user });
});

module.exports = router;
