export interface User {
  id: number;
  name: string;
  email: string;
  created_at?: string;
}

export interface Pedido {
  id: number;
  user_id: number | null;
  codigo_rastreio: string;
  nome_destinatario: string;
  endereco_entrega: string | null;
  telefone: string | null;
  email_contato: string | null;
  origem_uf: string;
  destino_uf: string;
  valor: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface RastreamentoEvento {
  status: string;
  local: string;
  latitude: number;
  longitude: number;
  ocorre_em: string;
  ordem: number;
  concluido: boolean;
}

export interface Rastreamento {
  codigo_rastreio: string;
  nome_destinatario: string;
  origem_uf: string;
  destino_uf: string;
  status_atual: string;
  local_atual: string;
  latitude: number;
  longitude: number;
  eventos: RastreamentoEvento[];
}

export interface Pagamento {
  metodo: string;
  status: string;
  valor: number;
  created_at: string;
}

export interface Frete {
  id: number;
  origem: string;
  destino: string;
  data_saida: string;
  data_entrega: string;
  valor: number;
}

export interface Cliente {
  id: number;
  nome: string;
  email: string;
  celular: string | null;
  cidade: string | null;
}
