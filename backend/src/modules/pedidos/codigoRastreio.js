const crypto = require('crypto');
const db = require('../../db');

function gerar() {
  const digits = crypto.randomInt(0, 10000000000).toString().padStart(10, '0');
  return `TBE${digits}`;
}

// Extremely unlikely to collide (10^10 space), but guarantee uniqueness anyway.
function gerarCodigoUnico() {
  const existe = db.prepare('SELECT 1 FROM pedidos WHERE codigo_rastreio = ?');
  let codigo = gerar();
  while (existe.get(codigo)) {
    codigo = gerar();
  }
  return codigo;
}

module.exports = { gerarCodigoUnico };
