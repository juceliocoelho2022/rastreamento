import { api } from './client';
import type { Pedido, Pagamento } from './types';

export interface NovoPedido {
  nome_destinatario: string;
  endereco_entrega?: string;
  telefone?: string;
  email_contato?: string;
  origem_uf?: string;
  destino_uf: string;
}

export function criarPedido(data: NovoPedido) {
  return api.post<{ pedido: Pedido }>('/pedidos', data);
}

export function meusPedidos() {
  return api.get<{ pedidos: Pedido[] }>('/pedidos');
}

export function buscarPedido(codigo: string) {
  return api.get<{ pedido: Pedido }>(`/pedidos/${codigo}`);
}

export function pagar(codigo: string, metodo: 'boleto' | 'pix' | 'cartao') {
  return api.post<{ pagamento: Pagamento; pedido: Pedido }>(`/pedidos/${codigo}/pagamento`, { metodo });
}

export function statusPagamento(codigo: string) {
  return api.get<{ pedido: Pedido; pagamento: Pagamento | null }>(`/pedidos/${codigo}/pagamento`);
}
