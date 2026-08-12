import { api } from './client';

export function enviarContato(data: { nome: string; email: string; mensagem: string }) {
  return api.post<{ ok: true }>('/contato', data);
}
