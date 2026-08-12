import { api } from './client';
import type { Rastreamento } from './types';

export function rastrear(codigo: string) {
  return api.get<Rastreamento>(`/rastreamento/${codigo}`);
}
