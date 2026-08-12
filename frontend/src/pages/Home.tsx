import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export default function Home() {
  return (
    <div>
      <Card style={{ textAlign: 'center', marginBottom: 'var(--space-4)' }}>
        <h1>Track Brasil Express</h1>
        <p>Envie e rastreie suas encomendas em qualquer lugar do Brasil.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
          <Link to="/pedidos/novo">
            <Button>Enviar um pedido</Button>
          </Link>
          <Link to="/rastreamento">
            <Button variant="secondary">Rastrear pedido</Button>
          </Link>
        </div>
      </Card>

      <div className="info-grid">
        <Card>
          <h3>Rastreamento em tempo real</h3>
          <p>Acompanhe cada etapa da sua encomenda, do envio à entrega.</p>
        </Card>
        <Card>
          <h3>Consulta de frete</h3>
          <p>
            Veja o histórico de valores entre estados na página de <Link to="/frete">Frete</Link>.
          </p>
        </Card>
        <Card>
          <h3>Suporte dedicado</h3>
          <p>
            Precisa de ajuda? Fale com a gente em <Link to="/contato">Contato</Link>.
          </p>
        </Card>
      </div>
    </div>
  );
}
