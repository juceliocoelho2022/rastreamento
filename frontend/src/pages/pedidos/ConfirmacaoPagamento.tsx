import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { statusPagamento } from '../../api/pedidos';
import { ApiError } from '../../api/client';
import type { Pagamento, Pedido } from '../../api/types';

export default function ConfirmacaoPagamento() {
  const { codigo } = useParams<{ codigo: string }>();
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [pagamento, setPagamento] = useState<Pagamento | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!codigo) return;
    statusPagamento(codigo)
      .then((res) => {
        setPedido(res.pedido);
        setPagamento(res.pagamento);
      })
      .catch((err) => setErro(err instanceof ApiError ? err.message : 'Pedido não encontrado.'));
  }, [codigo]);

  if (erro) {
    return (
      <div className="form-page">
        <Card>
          <p className="form-error">{erro}</p>
        </Card>
      </div>
    );
  }

  if (!pedido) return null;

  const aprovado = pagamento?.status === 'aprovado';

  return (
    <div className="form-page">
      <Card>
        <div className="page-header">
          <h1>{aprovado ? 'Pagamento aprovado' : 'Pagamento recusado'}</h1>
          <p>
            Pedido <strong>{pedido.codigo_rastreio}</strong> — {pedido.nome_destinatario}
          </p>
        </div>

        {aprovado ? (
          <p>Seu pedido foi confirmado e já está na fila para separação.</p>
        ) : (
          <p>Não foi possível aprovar o pagamento. Tente novamente com outro método.</p>
        )}

        <div className="form-links" style={{ marginTop: 'var(--space-4)' }}>
          <Link to="/pedidos">Meus pedidos</Link>
          {aprovado ? (
            <Link to="/rastreamento">Rastrear pedido</Link>
          ) : (
            <Link to={`/pedidos/${pedido.codigo_rastreio}/pagamento`}>
              <Button variant="secondary">Tentar novamente</Button>
            </Link>
          )}
        </div>
      </Card>
    </div>
  );
}
