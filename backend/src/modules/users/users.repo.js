const db = require('../../db');

function findById(id) {
  return db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?').get(id);
}

function updateName(id, name) {
  db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name, id);
  return findById(id);
}

module.exports = { findById, updateName };
