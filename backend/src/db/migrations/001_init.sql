CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS clientes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  celular TEXT,
  cidade TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS pedidos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(id),
  codigo_rastreio TEXT NOT NULL UNIQUE,
  nome_destinatario TEXT NOT NULL,
  endereco_entrega TEXT,
  telefone TEXT,
  email_contato TEXT,
  origem_uf TEXT NOT NULL DEFAULT 'SP',
  destino_uf TEXT NOT NULL,
  valor REAL NOT NULL DEFAULT 20.00,
  status TEXT NOT NULL DEFAULT 'aguardando_pagamento',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_pedidos_user_id ON pedidos(user_id);

CREATE TABLE IF NOT EXISTS pagamentos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pedido_id INTEGER NOT NULL REFERENCES pedidos(id),
  metodo TEXT NOT NULL,
  status TEXT NOT NULL,
  valor REAL NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS rastreamento_eventos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pedido_id INTEGER NOT NULL REFERENCES pedidos(id),
  status TEXT NOT NULL,
  local TEXT NOT NULL,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  ocorre_em TEXT NOT NULL,
  ordem INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rastreamento_pedido_id ON rastreamento_eventos(pedido_id);

CREATE TABLE IF NOT EXISTS fretes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  origem TEXT NOT NULL,
  destino TEXT NOT NULL,
  data_saida TEXT NOT NULL,
  data_entrega TEXT NOT NULL,
  valor REAL NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_fretes_origem_destino ON fretes(origem, destino);

CREATE TABLE IF NOT EXISTS mensagens_contato (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  mensagem TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
