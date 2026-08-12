import { useEffect, useMemo, useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { meusPedidos } from '../../api/pedidos';
import { ApiError } from '../../api/client';
import type { Pedido } from '../../api/types';

const STATUS_LABEL: Record<string, string> = {
  aguardando_pagamento: 'Aguardando pagamento',
  confirmado: 'Confirmado',
  pagamento_recusado: 'Pagamento recusado',
};

function exportarCsv(pedidos: Pedido[]) {
  const cabecalho = ['Código', 'Destinatário', 'Destino', 'Valor', 'Status', 'Criado em'];
  const linhas = pedidos.map((p) => [
    p.codigo_rastreio,
    p.nome_destinatario,
    p.destino_uf,
    p.valor.toFixed(2),
    STATUS_LABEL[p.status] ?? p.status,
    p.created_at,
  ]);
  const csv = [cabecalho, ...linhas].map((linha) => linha.join(';')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'meus-pedidos.csv';
  link.click();
  URL.revokeObjectURL(url);
}

async function exportarPdf(pedidos: Pedido[]) {
  const { jsPDF } = await import('jspdf');
  const autoTable = (await import('jspdf-autotable')).default;
  const doc = new jsPDF();
  doc.text('Meus Pedidos — Track Brasil Express', 14, 16);
  autoTable(doc, {
    startY: 22,
    head: [['Código', 'Destinatário', 'Destino', 'Valor', 'Status']],
    body: pedidos.map((p) => [
      p.codigo_rastreio,
      p.nome_destinatario,
      p.destino_uf,
      `R$ ${p.valor.toFixed(2)}`,
      STATUS_LABEL[p.status] ?? p.status,
    ]),
  });
  doc.save('meus-pedidos.pdf');
}

export default function MeusPedidos() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [filtro, setFiltro] = useState('todos');
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    meusPedidos()
      .then(({ pedidos }) => setPedidos(pedidos))
      .catch((err) => setErro(err instanceof ApiError ? err.message : 'Não foi possível carregar os pedidos.'))
      .finally(() => setCarregando(false));
  }, []);

  const pedidosFiltrados = useMemo(
    () => (filtro === 'todos' ? pedidos : pedidos.filter((p) => p.status === filtro)),
    [pedidos, filtro]
  );

  return (
    <Card>
      <div className="page-header">
        <h1>Meus Pedidos</h1>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
        <select value={filtro} onChange={(e) => setFiltro(e.target.value)} style={{ marginBottom: 0, width: 'auto' }}>
          <option value="todos">Todos os status</option>
          <option value="aguardando_pagamento">Aguardando pagamento</option>
          <option value="confirmado">Confirmado</option>
          <option value="pagamento_recusado">Pagamento recusado</option>
        </select>
        <Button variant="secondary" onClick={() => exportarCsv(pedidosFiltrados)} disabled={!pedidosFiltrados.length}>
          Exportar CSV
        </Button>
        <Button variant="secondary" onClick={() => exportarPdf(pedidosFiltrados)} disabled={!pedidosFiltrados.length}>
          Exportar PDF
        </Button>
      </div>

      {erro && <p className="form-error">{erro}</p>}
      {carregando && <p>Carregando…</p>}

      {!carregando && !pedidosFiltrados.length && <p>Nenhum pedido encontrado.</p>}

      {!!pedidosFiltrados.length && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--color-glass-border)' }}>
                <th style={{ padding: 'var(--space-2)' }}>Código</th>
                <th style={{ padding: 'var(--space-2)' }}>Destinatário</th>
                <th style={{ padding: 'var(--space-2)' }}>Destino</th>
                <th style={{ padding: 'var(--space-2)' }}>Valor</th>
                <th style={{ padding: 'var(--space-2)' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {pedidosFiltrados.map((pedido) => (
                <tr key={pedido.id} style={{ borderBottom: '1px solid var(--color-glass-border)' }}>
                  <td style={{ padding: 'var(--space-2)' }}>{pedido.codigo_rastreio}</td>
                  <td style={{ padding: 'var(--space-2)' }}>{pedido.nome_destinatario}</td>
                  <td style={{ padding: 'var(--space-2)' }}>{pedido.destino_uf}</td>
                  <td style={{ padding: 'var(--space-2)' }}>R$ {pedido.valor.toFixed(2)}</td>
                  <td style={{ padding: 'var(--space-2)' }}>{STATUS_LABEL[pedido.status] ?? pedido.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
