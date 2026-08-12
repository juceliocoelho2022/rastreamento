const db = require('../../db');

const METODOS_VALIDOS = ['boleto', 'pix', 'cartao'];

// Aprovação simulada: sem gateway real, sem cobrança de verdade.
// 90% de sucesso para permitir demonstrar o caminho de recusa também.
function simularAprovacao() {
  return Math.random() < 0.9 ? 'aprovado' : 'recusado';
}

function registrarPagamento(pedido, metodo) {
  const status = simularAprovacao();
  db.prepare('INSERT INTO pagamentos (pedido_id, metodo, status, valor) VALUES (?, ?, ?, ?)').run(
    pedido.id,
    metodo,
    status,
    pedido.valor
  );
  const novoStatusPedido = status === 'aprovado' ? 'confirmado' : 'pagamento_recusado';
  db.prepare("UPDATE pedidos SET status = ?, updated_at = datetime('now') WHERE id = ?").run(novoStatusPedido, pedido.id);
  return { status, metodo, valor: pedido.valor };
}

function ultimoPagamento(pedidoId) {
  return db
    .prepare('SELECT metodo, status, valor, created_at FROM pagamentos WHERE pedido_id = ? ORDER BY created_at DESC LIMIT 1')
    .get(pedidoId);
}

module.exports = { METODOS_VALIDOS, registrarPagamento, ultimoPagamento };
