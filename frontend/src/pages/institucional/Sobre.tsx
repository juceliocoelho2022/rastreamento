import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';

const LINKS = [
  { to: '/sobre-a-empresa', label: 'Sobre a Empresa' },
  { to: '/fundacao', label: 'Fundação' },
  { to: '/missao', label: 'Missão' },
  { to: '/valores', label: 'Valores' },
  { to: '/marcos-importantes', label: 'Marcos Importantes' },
  { to: '/nossos-compromissos', label: 'Nossos Compromissos' },
  { to: '/politica-de-qualidade', label: 'Política de Qualidade' },
];

export default function Sobre() {
  return (
    <Card>
      <div className="page-header">
        <h1>Sobre a Track Brasil Express</h1>
        <p>Conheça mais sobre a empresa.</p>
      </div>
      <div className="link-grid">
        {LINKS.map((link) => (
          <Link key={link.to} to={link.to}>
            {link.label}
          </Link>
        ))}
      </div>
    </Card>
  );
}
