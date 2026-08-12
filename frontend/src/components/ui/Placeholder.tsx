import { Card } from './Card';

// Stub usado apenas durante o desenvolvimento das próximas fases da reescrita —
// cada página que renderiza isto ainda vai ser substituída por sua implementação real.
export function Placeholder({ title }: { title: string }) {
  return (
    <Card>
      <h1>{title}</h1>
      <p>Em construção.</p>
    </Card>
  );
}
