import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ESTADOS } from '../../constants/estados';

export default function Frete() {
  const navigate = useNavigate();
  const [origem, setOrigem] = useState('');
  const [destino, setDestino] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (origem) params.set('origem', origem);
    if (destino) params.set('destino', destino);
    navigate(`/frete/resultados?${params.toString()}`);
  }

  return (
    <div className="form-page">
      <Card>
        <div className="page-header">
          <h1>Consultar Frete</h1>
          <p>Veja o histórico de fretes entre estados.</p>
        </div>
        <form onSubmit={handleSubmit}>
          <label htmlFor="origem">Origem</label>
          <select id="origem" value={origem} onChange={(e) => setOrigem(e.target.value)}>
            <option value="">Qualquer origem</option>
            {ESTADOS.map((estado) => (
              <option key={estado.uf} value={estado.uf}>
                {estado.nome}
              </option>
            ))}
          </select>

          <label htmlFor="destino">Destino</label>
          <select id="destino" value={destino} onChange={(e) => setDestino(e.target.value)}>
            <option value="">Qualquer destino</option>
            {ESTADOS.map((estado) => (
              <option key={estado.uf} value={estado.uf}>
                {estado.nome}
              </option>
            ))}
          </select>

          <Button type="submit" style={{ width: '100%' }}>
            Consultar
          </Button>
        </form>
      </Card>
    </div>
  );
}
