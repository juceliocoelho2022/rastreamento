import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Bundlers quebram os caminhos padrão do Leaflet para os ícones do marcador;
// isso reaponta explicitamente para os assets já resolvidos pelo Vite.
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { rastrear } from '../../api/rastreamento';
import { ApiError } from '../../api/client';
import type { Rastreamento as RastreamentoData } from '../../api/types';
import './Rastreamento.css';

function formatarData(iso: string) {
  return new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
}

export default function Rastreamento() {
  const [codigo, setCodigo] = useState('');
  const [resultado, setResultado] = useState<RastreamentoData | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [buscando, setBuscando] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  // O mapa só é criado quando o usuário efetivamente busca um código — ao
  // contrário da versão antiga, que iniciava mapa + animação automaticamente
  // ao carregar a página, independente de qualquer ação do usuário.
  useEffect(() => {
    if (!resultado || !mapContainerRef.current) return;

    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap',
      }).addTo(mapRef.current);
    }

    const map = mapRef.current;
    map.setView([resultado.latitude, resultado.longitude], 6);

    const marker = L.marker([resultado.latitude, resultado.longitude]).addTo(map);
    marker.bindPopup(`${resultado.status_atual} — ${resultado.local_atual}`).openPopup();

    return () => {
      marker.remove();
    };
  }, [resultado]);

  useEffect(() => {
    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErro(null);
    setBuscando(true);
    try {
      const dados = await rastrear(codigo.trim().toUpperCase());
      setResultado(dados);
    } catch (err) {
      setResultado(null);
      setErro(err instanceof ApiError ? err.message : 'Não foi possível rastrear este código.');
    } finally {
      setBuscando(false);
    }
  }

  return (
    <div>
      <Card>
        <div className="page-header">
          <h1>Rastreamento</h1>
          <p>Digite o código de rastreio para acompanhar seu pedido.</p>
        </div>
        <form onSubmit={handleSubmit} className="rastreamento-form">
          <input
            aria-label="Código de rastreio"
            placeholder="TBE0000000000"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            required
          />
          <Button type="submit" disabled={buscando}>
            {buscando ? 'Buscando…' : 'Rastrear'}
          </Button>
        </form>
        {erro && <p className="form-error">{erro}</p>}
      </Card>

      {resultado && (
        <Card style={{ marginTop: 'var(--space-4)' }}>
          <h2>
            {resultado.codigo_rastreio} — {resultado.nome_destinatario}
          </h2>
          <p>
            Status atual: <strong>{resultado.status_atual}</strong> ({resultado.local_atual})
          </p>

          <div ref={mapContainerRef} className="rastreamento-map" />

          <ol className="rastreamento-timeline">
            {resultado.eventos.map((evento) => (
              <li key={evento.ordem} className={evento.concluido ? 'is-done' : ''}>
                <span className="rastreamento-timeline-status">{evento.status}</span>
                <span className="rastreamento-timeline-local">{evento.local}</span>
                <span className="rastreamento-timeline-data">{formatarData(evento.ocorre_em)}</span>
              </li>
            ))}
          </ol>
        </Card>
      )}
    </div>
  );
}
