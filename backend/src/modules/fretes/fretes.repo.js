const db = require('../../db');

function buscar({ origem, destino }) {
  let sql = 'SELECT * FROM fretes WHERE 1=1';
  const params = {};
  if (origem) {
    sql += ' AND origem = @origem';
    params.origem = origem;
  }
  if (destino) {
    sql += ' AND destino = @destino';
    params.destino = destino;
  }
  sql += ' ORDER BY data_saida DESC';
  return db.prepare(sql).all(params);
}

module.exports = { buscar };
