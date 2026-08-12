import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { updateMe } from '../../api/users';
import { ApiError } from '../../api/client';

export default function Conta() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [salvo, setSalvo] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);

  if (!user) return null;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErro(null);
    setSalvo(false);
    setSalvando(true);
    try {
      await updateMe(name);
      setSalvo(true);
    } catch (err) {
      setErro(err instanceof ApiError ? err.message : 'Não foi possível salvar.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="form-page">
      <Card>
        <div className="page-header">
          <h1>Meus Dados</h1>
          <p>{user.email}</p>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Nome</label>
          <input id="name" required value={name} onChange={(e) => setName(e.target.value)} />

          {erro && <p className="form-error">{erro}</p>}
          {salvo && <p style={{ color: 'var(--color-success)', marginTop: '-8px', marginBottom: 'var(--space-3)' }}>Dados salvos.</p>}

          <Button type="submit" disabled={salvando} style={{ width: '100%' }}>
            {salvando ? 'Salvando…' : 'Salvar'}
          </Button>
        </form>
        <div className="form-links">
          <Link to="/pedidos">Meus pedidos</Link>
          <Link to="/pedidos/novo">Criar pedido</Link>
        </div>
      </Card>
    </div>
  );
}
