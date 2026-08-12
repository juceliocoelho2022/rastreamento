import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { buscarPedido, pagar } from '../../api/pedidos';
import { ApiError } from '../../api/client';
import type { Pedido } from '../../api/types';

const METODOS = [
  { valor: 'pix', label: 'Pix' },
  { valor: 'boleto', label: 'Boleto' },
  { valor: 'cartao', label: 'Cartão' },
] as const;

export default function Pagamento() {
  const { codigo } = useParams<{ codigo: string }>();
  const navigate = useNavigate();
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [metodo, setMetodo] = useState<'pix' | 'boleto' | 'cartao'>('pix');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [pagando, setPagando] = useState(false);

  useEffect(() => {
    if (!codigo) return;
    buscarPedido(codigo)
      .then(({ pedido }) => setPedido(pedido))
      .catch((err) => setErro(err instanceof ApiError ? err.message : 'Pedido não encontrado.'))
      .finally(() => setCarregando(false));
  }, [codigo]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!codigo) return;
    setErro(null);
    setPagando(true);
    try {
      await pagar(codigo, metodo);
      navigate(`/pedidos/${codigo}/confirmacao`);
    } catch (err) {
      setErro(err instanceof ApiError ? err.message : 'Não foi possível processar o pagamento.');
    } finally {
      setPagando(false);
    }
  }

  if (carregando) return null;

  if (!pedido) {
    return (
      <div className="form-page">
        <Card>
          <p className="form-error">{erro ?? 'Pedido não encontrado.'}</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="form-page">
      <Card>
        <div className="page-header">
          <h1>Pagamento</h1>
          <p>
            Pedido <strong>{pedido.codigo_rastreio}</strong> — {pedido.nome_destinatario}
          </p>
        </div>

        <p style={{ fontSize: '1.5rem', margin: '0 0 var(--space-4)' }}>
          R$ {pedido.valor.toFixed(2).replace('.', ',')}
        </p>

        <form onSubmit={handleSubmit}>
          <label>Forma de pagamento</label>
          <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
            {METODOS.map((m) => (
              <label key={m.valor} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', margin: 0 }}>
                <input
                  type="radio"
                  name="metodo"
                  value={m.valor}
                  checked={metodo === m.valor}
                  onChange={() => setMetodo(m.valor)}
                  style={{ width: 'auto', marginBottom: 0 }}
                />
                {m.label}
              </label>
            ))}
          </div>

          {erro && <p className="form-error">{erro}</p>}

          <Button type="submit" disabled={pagando} style={{ width: '100%' }}>
            {pagando ? 'Processando…' : 'Confirmar pagamento'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
