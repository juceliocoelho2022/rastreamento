import { Card } from '../../components/ui/Card';

const SERVICOS = [
  {
    titulo: 'Última Milha',
    descricao: 'Entrega porta a porta com rastreamento em tempo real, otimizada para prazos curtos em áreas urbanas.',
  },
  {
    titulo: 'Transporte Multimodal',
    descricao: 'Combinação de modais rodoviário, aéreo e marítimo para rotas de longa distância com melhor custo-benefício.',
  },
  {
    titulo: 'Rastreamento em Tempo Real',
    descricao: 'Acompanhamento do pedido do momento da coleta até a entrega, com atualizações de status a cada etapa.',
  },
  {
    titulo: 'Gestão de Armazéns',
    descricao: 'Armazenagem e separação de estoque integradas ao fluxo de pedidos, reduzindo o tempo entre compra e envio.',
  },
  {
    titulo: 'Entregas Customizadas',
    descricao: 'Janelas de entrega, instruções especiais e opções de agendamento para necessidades específicas do cliente.',
  },
];

export default function Servicos() {
  return (
    <div>
      <div className="page-header">
        <h1>Serviços</h1>
        <p>O que a Track Brasil Express oferece para sua operação logística.</p>
      </div>
      <div className="info-grid">
        {SERVICOS.map((servico) => (
          <Card key={servico.titulo}>
            <h3>{servico.titulo}</h3>
            <p>{servico.descricao}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
