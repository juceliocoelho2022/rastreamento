import { api } from './client';
import type { Cliente } from './types';

export interface ClienteInput {
  nome: string;
  email: string;
  celular?: string;
  cidade?: string;
}

export function listarClientes() {
  return api.get<{ clientes: Cliente[] }>('/clientes');
}

export function criarCliente(data: ClienteInput) {
  return api.post<{ cliente: Cliente }>('/clientes', data);
}

export function atualizarCliente(id: number, data: ClienteInput) {
  return api.put<{ cliente: Cliente }>(`/clientes/${id}`, data);
}

export function removerCliente(id: number) {
  return api.delete<void>(`/clientes/${id}`);
}
