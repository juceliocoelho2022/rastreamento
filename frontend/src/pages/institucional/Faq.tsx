import { useState } from 'react';
import { Card } from '../../components/ui/Card';

const PERGUNTAS = [
  {
    pergunta: 'Como acompanho meu pedido?',
    resposta: 'Use o código de rastreio recebido na criação do pedido na página de Rastreamento.',
  },
  {
    pergunta: 'Quanto tempo leva uma entrega?',
    resposta: 'O prazo varia conforme origem e destino — consulte a página de Frete para uma estimativa.',
  },
  {
    pergunta: 'Como cancelo ou altero um pedido?',
    resposta: 'Entre em contato com o Suporte informando o código de rastreio do pedido.',
  },
];

export default function Faq() {
  const [aberta, setAberta] = useState<number | null>(0);

  return (
    <div>
      <div className="page-header">
        <h1>Perguntas Frequentes</h1>
      </div>
      {PERGUNTAS.map((item, index) => (
        <Card key={item.pergunta} style={{ marginBottom: 'var(--space-3)', cursor: 'pointer' }}>
          <div onClick={() => setAberta(aberta === index ? null : index)}>
            <h3 style={{ margin: 0 }}>{item.pergunta}</h3>
            {aberta === index && <p style={{ marginTop: 'var(--space-2)' }}>{item.resposta}</p>}
          </div>
        </Card>
      ))}
    </div>
  );
}
