import { Card } from '../../components/ui/Card';

const VALORES = ['Inovação', 'Compromisso', 'Sustentabilidade', 'Ética'];

export default function Valores() {
  return (
    <Card>
      <div className="page-header">
        <h1>Valores</h1>
      </div>
      <ul>
        {VALORES.map((valor) => (
          <li key={valor}>{valor}</li>
        ))}
      </ul>
    </Card>
  );
}
