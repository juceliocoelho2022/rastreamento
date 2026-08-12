import { useState } from 'react';
import type { FormEvent } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { enviarContato } from '../../api/contato';
import { ApiError } from '../../api/client';

export default function Contato() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErro(null);
    setEnviando(true);
    try {
      await enviarContato({ nome, email, mensagem });
      setEnviado(true);
      setNome('');
      setEmail('');
      setMensagem('');
    } catch (err) {
      setErro(err instanceof ApiError ? err.message : 'Não foi possível enviar sua mensagem.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="form-page">
      <Card>
        <div className="page-header">
          <h1>Fale Conosco</h1>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="nome">Nome</label>
          <input id="nome" required value={nome} onChange={(e) => setNome(e.target.value)} />

          <label htmlFor="email">Email</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />

          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            id="mensagem"
            required
            rows={5}
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
          />

          {erro && <p className="form-error">{erro}</p>}
          {enviado && <p style={{ color: 'var(--color-success)', marginBottom: 'var(--space-3)' }}>Mensagem enviada com sucesso.</p>}

          <Button type="submit" disabled={enviando} style={{ width: '100%' }}>
            {enviando ? 'Enviando…' : 'Enviar'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
