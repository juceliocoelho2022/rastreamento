const db = require('../../db');

function list() {
  return db.prepare('SELECT * FROM clientes ORDER BY nome').all();
}

function findById(id) {
  return db.prepare('SELECT * FROM clientes WHERE id = ?').get(id);
}

function create({ nome, email, celular, cidade }) {
  const result = db
    .prepare('INSERT INTO clientes (nome, email, celular, cidade) VALUES (?, ?, ?, ?)')
    .run(nome, email, celular ?? null, cidade ?? null);
  return findById(result.lastInsertRowid);
}

function update(id, { nome, email, celular, cidade }) {
  db.prepare('UPDATE clientes SET nome = ?, email = ?, celular = ?, cidade = ? WHERE id = ?').run(
    nome,
    email,
    celular ?? null,
    cidade ?? null,
    id
  );
  return findById(id);
}

function remove(id) {
  db.prepare('DELETE FROM clientes WHERE id = ?').run(id);
}

module.exports = { list, findById, create, update, remove };
