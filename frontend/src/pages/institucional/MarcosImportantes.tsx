import { Card } from '../../components/ui/Card';

const MARCOS = [
  { ano: 2000, descricao: 'Início das operações de transporte rodoviário regional.' },
  { ano: 2013, descricao: 'Expansão para entregas interestaduais.' },
  { ano: 2016, descricao: 'Lançamento do rastreamento online de pedidos.' },
  { ano: 2019, descricao: 'Abertura de novos centros de distribuição.' },
  { ano: 2023, descricao: 'Modernização da plataforma digital de rastreamento.' },
];

export default function MarcosImportantes() {
  return (
    <Card>
      <div className="page-header">
        <h1>Marcos Importantes</h1>
      </div>
      <ol className="rastreamento-timeline" style={{ listStyle: 'none', padding: 0 }}>
        {MARCOS.map((marco) => (
          <li key={marco.ano} style={{ padding: 'var(--space-2) 0', borderBottom: '1px solid var(--color-glass-border)' }}>
            <strong>{marco.ano}</strong> — {marco.descricao}
          </li>
        ))}
      </ol>
    </Card>
  );
}
