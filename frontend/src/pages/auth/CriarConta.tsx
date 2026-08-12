import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { ApiError } from '../../api/client';

export default function CriarConta() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErro(null);
    setEnviando(true);
    try {
      await register(name, email, password);
      navigate('/conta', { replace: true });
    } catch (err) {
      setErro(err instanceof ApiError ? err.message : 'Não foi possível criar a conta. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="form-page">
      <Card>
        <div className="page-header">
          <h1>Criar Conta</h1>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Nome</label>
          <input id="name" required value={name} onChange={(e) => setName(e.target.value)} />

          <label htmlFor="email">Email</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />

          <label htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {erro && <p className="form-error">{erro}</p>}

          <Button type="submit" disabled={enviando} style={{ width: '100%' }}>
            {enviando ? 'Criando…' : 'Criar conta'}
          </Button>
        </form>
        <div className="form-links">
          <Link to="/">← Voltar</Link>
          <Link to="/login">Já tenho conta</Link>
        </div>
      </Card>
    </div>
  );
}
