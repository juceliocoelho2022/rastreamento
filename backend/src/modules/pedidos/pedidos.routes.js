const { Router } = require('express');
const { z } = require('zod');
const { validateBody } = require('../../middleware/validate');
const { HttpError } = require('../../middleware/errorHandler');
const { requireAuth } = require('../../middleware/auth');
const { CAPITAIS_UF } = require('../rastreamento/estados');
const { gerarTimeline } = require('../rastreamento/timeline.service');
const pagamentosService = require('../pagamentos/pagamentos.service');
const pedidosRepo = require('./pedidos.repo');
const { gerarCodigoUnico } = require('./codigoRastreio');

const router = Router();

const ufSchema = z.enum(Object.keys(CAPITAIS_UF));

const criarPedidoSchema = z.object({
  nome_destinatario: z.string().trim().min(2, 'nome do destinatário é obrigatório'),
  endereco_entrega: z.string().trim().optional(),
  telefone: z.string().trim().optional(),
  email_contato: z.string().trim().email().optional().or(z.literal('')),
  origem_uf: ufSchema.default('SP'),
  destino_uf: ufSchema,
});

// Substitui os dois fluxos concorrentes de criação de pedido do frontend antigo
// (criar-pedido.html e envio.html) por um único endpoint.
router.post('/', validateBody(criarPedidoSchema), (req, res) => {
  const codigo = gerarCodigoUnico();
  const pedido = pedidosRepo.create({
    userId: req.user?.id,
    codigo,
    ...req.body,
  });
  gerarTimeline(pedido);
  res.status(201).json({ pedido });
});

router.get('/', requireAuth, (req, res) => {
  res.json({ pedidos: pedidosRepo.listByUser(req.user.id) });
});

router.get('/:codigo', (req, res) => {
  const pedido = pedidosRepo.findByCodigo(req.params.codigo.toUpperCase());
  if (!pedido) throw new HttpError(404, 'Pedido não encontrado');
  res.json({ pedido });
});

const pagamentoSchema = z.object({
  metodo: z.enum(pagamentosService.METODOS_VALIDOS),
});

router.post('/:codigo/pagamento', validateBody(pagamentoSchema), (req, res) => {
  const pedido = pedidosRepo.findByCodigo(req.params.codigo.toUpperCase());
  if (!pedido) throw new HttpError(404, 'Pedido não encontrado');
  if (pedido.status === 'confirmado') throw new HttpError(409, 'Este pedido já foi pago');

  const resultado = pagamentosService.registrarPagamento(pedido, req.body.metodo);
  res.json({ pagamento: resultado, pedido: pedidosRepo.findById(pedido.id) });
});

router.get('/:codigo/pagamento', (req, res) => {
  const pedido = pedidosRepo.findByCodigo(req.params.codigo.toUpperCase());
  if (!pedido) throw new HttpError(404, 'Pedido não encontrado');
  const pagamento = pagamentosService.ultimoPagamento(pedido.id);
  res.json({ pedido, pagamento: pagamento ?? null });
});

module.exports = router;
