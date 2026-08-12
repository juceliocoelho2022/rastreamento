import { Card } from '../../components/ui/Card';

export default function Suporte() {
  return (
    <div className="form-page">
      <Card>
        <div className="page-header">
          <h1>Suporte</h1>
          <p>Fale com a nossa equipe pelos canais abaixo.</p>
        </div>
        <p>
          <strong>Email:</strong> suporte@trackbrasilexpress.com.br
        </p>
        <p>
          <strong>Telefone:</strong> (11) 4000-0000
        </p>
        <p>
          <strong>Horário de atendimento:</strong> Segunda a sexta, 8h às 18h
        </p>
      </Card>
    </div>
  );
}
