const db = require('../../db');

const VALOR_FRETE_PADRAO = 20.0;

function create({ userId, codigo, nome_destinatario, endereco_entrega, telefone, email_contato, origem_uf, destino_uf }) {
  const result = db
    .prepare(
      `INSERT INTO pedidos (user_id, codigo_rastreio, nome_destinatario, endereco_entrega, telefone, email_contato, origem_uf, destino_uf, valor, status)
       VALUES (@userId, @codigo, @nome_destinatario, @endereco_entrega, @telefone, @email_contato, @origem_uf, @destino_uf, @valor, 'aguardando_pagamento')`
    )
    .run({
      userId: userId ?? null,
      codigo,
      nome_destinatario,
      endereco_entrega: endereco_entrega ?? null,
      telefone: telefone ?? null,
      email_contato: email_contato ?? null,
      origem_uf,
      destino_uf,
      valor: VALOR_FRETE_PADRAO,
    });
  return findById(result.lastInsertRowid);
}

function findById(id) {
  return db.prepare('SELECT * FROM pedidos WHERE id = ?').get(id);
}

function findByCodigo(codigo) {
  return db.prepare('SELECT * FROM pedidos WHERE codigo_rastreio = ?').get(codigo);
}

function listByUser(userId) {
  return db.prepare('SELECT * FROM pedidos WHERE user_id = ? ORDER BY created_at DESC').all(userId);
}

function updateStatus(id, status) {
  db.prepare("UPDATE pedidos SET status = ?, updated_at = datetime('now') WHERE id = ?").run(status, id);
  return findById(id);
}

module.exports = { create, findById, findByCodigo, listByUser, updateStatus };
