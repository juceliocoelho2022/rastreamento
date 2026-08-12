import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ESTADOS } from '../../constants/estados';
import { criarPedido } from '../../api/pedidos';
import { ApiError } from '../../api/client';

export default function CriarPedido() {
  const navigate = useNavigate();
  const [nomeDestinatario, setNomeDestinatario] = useState('');
  const [enderecoEntrega, setEnderecoEntrega] = useState('');
  const [telefone, setTelefone] = useState('');
  const [emailContato, setEmailContato] = useState('');
  const [destinoUf, setDestinoUf] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErro(null);
    setEnviando(true);
    try {
      const { pedido } = await criarPedido({
        nome_destinatario: nomeDestinatario,
        endereco_entrega: enderecoEntrega || undefined,
        telefone: telefone || undefined,
        email_contato: emailContato || undefined,
        destino_uf: destinoUf,
      });
      navigate(`/pedidos/${pedido.codigo_rastreio}/pagamento`);
    } catch (err) {
      setErro(err instanceof ApiError ? err.message : 'Não foi possível criar o pedido. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="form-page">
      <Card>
        <div className="page-header">
          <h1>Criar Pedido</h1>
          <p>Informe os dados do destinatário para gerar o código de rastreio.</p>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="nome">Nome do destinatário</label>
          <input id="nome" required value={nomeDestinatario} onChange={(e) => setNomeDestinatario(e.target.value)} />

          <label htmlFor="endereco">Endereço de entrega</label>
          <input id="endereco" value={enderecoEntrega} onChange={(e) => setEnderecoEntrega(e.target.value)} />

          <label htmlFor="telefone">Telefone</label>
          <input id="telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />

          <label htmlFor="email">Email de contato</label>
          <input
            id="email"
            type="email"
            value={emailContato}
            onChange={(e) => setEmailContato(e.target.value)}
          />

          <label htmlFor="destino">UF de destino</label>
          <select id="destino" required value={destinoUf} onChange={(e) => setDestinoUf(e.target.value)}>
            <option value="" disabled>
              Selecione…
            </option>
            {ESTADOS.map((estado) => (
              <option key={estado.uf} value={estado.uf}>
                {estado.nome}
              </option>
            ))}
          </select>

          {erro && <p className="form-error">{erro}</p>}

          <Button type="submit" disabled={enviando} style={{ width: '100%' }}>
            {enviando ? 'Criando…' : 'Criar pedido'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
