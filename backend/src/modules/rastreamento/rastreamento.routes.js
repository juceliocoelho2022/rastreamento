const { Router } = require('express');
const { HttpError } = require('../../middleware/errorHandler');
const pedidosRepo = require('../pedidos/pedidos.repo');
const { estadoAtual } = require('./timeline.service');

const router = Router();

// Substitui o antigo GET /rastrear/:placa (dados hardcoded + Mapbox) por um
// rastreamento real, baseado na timeline simulada gerada na criação do pedido.
router.get('/:codigo', (req, res) => {
  const pedido = pedidosRepo.findByCodigo(req.params.codigo.toUpperCase());
  if (!pedido) throw new HttpError(404, 'Pedido não encontrado para este código de rastreio');

  const estado = estadoAtual(pedido.id);
  res.json({
    codigo_rastreio: pedido.codigo_rastreio,
    nome_destinatario: pedido.nome_destinatario,
    origem_uf: pedido.origem_uf,
    destino_uf: pedido.destino_uf,
    ...estado,
  });
});

module.exports = router;
