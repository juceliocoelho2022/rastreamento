import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { buscarFretes } from '../../api/fretes';
import { ApiError } from '../../api/client';
import type { Frete } from '../../api/types';

export default function ResultadosFrete() {
  const [searchParams] = useSearchParams();
  const origem = searchParams.get('origem') ?? '';
  const destino = searchParams.get('destino') ?? '';

  const [fretes, setFretes] = useState<Frete[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    setCarregando(true);
    buscarFretes({ origem: origem || undefined, destino: destino || undefined })
      .then(({ fretes }) => setFretes(fretes))
      .catch((err) => setErro(err instanceof ApiError ? err.message : 'Não foi possível buscar os fretes.'))
      .finally(() => setCarregando(false));
  }, [origem, destino]);

  return (
    <Card>
      <div className="page-header">
        <h1>Resultados do Frete</h1>
        <p>
          {origem || 'Qualquer origem'} → {destino || 'Qualquer destino'}
        </p>
      </div>

      {erro && <p className="form-error">{erro}</p>}
      {carregando && <p>Carregando…</p>}
      {!carregando && !fretes.length && <p>Nenhum frete encontrado para esse filtro.</p>}

      {!!fretes.length && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--color-glass-border)' }}>
                <th style={{ padding: 'var(--space-2)' }}>Origem</th>
                <th style={{ padding: 'var(--space-2)' }}>Destino</th>
                <th style={{ padding: 'var(--space-2)' }}>Saída</th>
                <th style={{ padding: 'var(--space-2)' }}>Entrega</th>
                <th style={{ padding: 'var(--space-2)' }}>Valor</th>
              </tr>
            </thead>
            <tbody>
              {fretes.map((frete) => (
                <tr key={frete.id} style={{ borderBottom: '1px solid var(--color-glass-border)' }}>
                  <td style={{ padding: 'var(--space-2)' }}>{frete.origem}</td>
                  <td style={{ padding: 'var(--space-2)' }}>{frete.destino}</td>
                  <td style={{ padding: 'var(--space-2)' }}>{frete.data_saida}</td>
                  <td style={{ padding: 'var(--space-2)' }}>{frete.data_entrega}</td>
                  <td style={{ padding: 'var(--space-2)' }}>R$ {frete.valor.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p style={{ marginTop: 'var(--space-4)' }}>
        <Link to="/frete">← Nova consulta</Link>
      </p>
    </Card>
  );
}
