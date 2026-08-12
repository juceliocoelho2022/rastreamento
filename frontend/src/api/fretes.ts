import { api } from './client';
import type { Frete } from './types';

export function buscarFretes(params: { origem?: string; destino?: string }) {
  const query = new URLSearchParams();
  if (params.origem) query.set('origem', params.origem);
  if (params.destino) query.set('destino', params.destino);
  const suffix = query.toString() ? `?${query.toString()}` : '';
  return api.get<{ fretes: Frete[] }>(`/fretes${suffix}`);
}
