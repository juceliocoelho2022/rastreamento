const { Router } = require('express');
const { z } = require('zod');
const { validateBody } = require('../../middleware/validate');
const db = require('../../db');

const router = Router();

const contatoSchema = z.object({
  nome: z.string().trim().min(2, 'nome é obrigatório'),
  email: z.string().trim().toLowerCase().email('email inválido'),
  mensagem: z.string().trim().min(5, 'mensagem muito curta'),
});

// Grava a mensagem para consulta posterior — sem envio de email real,
// igual ao comportamento (apenas simulado) da versão anterior do formulário.
router.post('/', validateBody(contatoSchema), (req, res) => {
  const { nome, email, mensagem } = req.body;
  db.prepare('INSERT INTO mensagens_contato (nome, email, mensagem) VALUES (?, ?, ?)').run(nome, email, mensagem);
  res.status(201).json({ ok: true });
});

module.exports = router;
