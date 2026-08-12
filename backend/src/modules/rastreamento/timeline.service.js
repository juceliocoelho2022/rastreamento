const db = require('../../db');
const { coordenadasDe } = require('./estados');

const ETAPAS = [
  { status: 'Pedido criado', offsetHoras: 0, posicao: 'origem' },
  { status: 'Em separação', offsetHoras: 6, posicao: 'origem' },
  { status: 'Em trânsito', offsetHoras: 24, posicao: 'meio' },
  { status: 'Saiu para entrega', offsetHoras: 48, posicao: 'destino' },
  { status: 'Entregue', offsetHoras: 72, posicao: 'destino' },
];

function interpolar(a, b, fracao) {
  return a + (b - a) * fracao;
}

const insertEvento = db.prepare(`
  INSERT INTO rastreamento_eventos (pedido_id, status, local, latitude, longitude, ocorre_em, ordem)
  VALUES (@pedido_id, @status, @local, @latitude, @longitude, @ocorre_em, @ordem)
`);

// Gera e persiste a linha do tempo simulada de um pedido no momento da criação,
// derivada deterministicamente de origem/destino — sem chamar nenhuma API externa.
function gerarTimeline(pedido) {
  const origem = coordenadasDe(pedido.origem_uf);
  const destino = coordenadasDe(pedido.destino_uf);
  const criadoEm = new Date(pedido.created_at.replace(' ', 'T') + 'Z');

  const inserirTodos = db.transaction(() => {
    ETAPAS.forEach((etapa, index) => {
      const fracao = etapa.posicao === 'origem' ? 0 : etapa.posicao === 'destino' ? 1 : 0.5;
      const ocorreEm = new Date(criadoEm.getTime() + etapa.offsetHoras * 60 * 60 * 1000);
      const local =
        etapa.posicao === 'destino'
          ? destino.cidade
          : etapa.posicao === 'meio'
            ? `A caminho de ${destino.cidade}`
            : origem.cidade;

      insertEvento.run({
        pedido_id: pedido.id,
        status: etapa.status,
        local,
        latitude: interpolar(origem.lat, destino.lat, fracao),
        longitude: interpolar(origem.lon, destino.lon, fracao),
        ocorre_em: ocorreEm.toISOString(),
        ordem: index + 1,
      });
    });
  });
  inserirTodos();
}

function timelineDoPedido(pedidoId) {
  return db
    .prepare('SELECT status, local, latitude, longitude, ocorre_em, ordem FROM rastreamento_eventos WHERE pedido_id = ? ORDER BY ordem')
    .all(pedidoId);
}

// A partir da timeline pré-gerada, determina o que "já aconteceu" comparando
// com o horário atual — assim o status avança sozinho com o tempo, sem cron job.
function estadoAtual(pedidoId) {
  const eventos = timelineDoPedido(pedidoId);
  const agora = Date.now();
  const ocorridos = eventos.filter((e) => new Date(e.ocorre_em).getTime() <= agora);
  const ultimo = ocorridos[ocorridos.length - 1] || eventos[0];
  return {
    status_atual: ultimo.status,
    local_atual: ultimo.local,
    latitude: ultimo.latitude,
    longitude: ultimo.longitude,
    eventos: eventos.map((e) => ({ ...e, concluido: new Date(e.ocorre_em).getTime() <= agora })),
  };
}

module.exports = { gerarTimeline, estadoAtual };
