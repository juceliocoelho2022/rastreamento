# Track Brasil Express — Rastreamento

Plataforma de envio e rastreamento de encomendas: backend em Node.js/Express + SQLite e frontend em React + Vite + TypeScript.

## Arquitetura

```
rastreamento/
  backend/     Express + better-sqlite3 (API REST em /api)
  frontend/    React + Vite + TypeScript (SPA)
```

O frontend fala apenas com `/api/*` no backend (proxied pelo Vite em dev). Autenticação é feita via JWT em cookie httpOnly — não há token em `localStorage`.

## Como rodar

Requer Node.js 18+.

```bash
npm install
cp backend/.env.example backend/.env   # ajuste JWT_SECRET
npm run dev
```

Isso sobe backend (`:3000`) e frontend (`:5173`) juntos via `concurrently`. Acesse http://localhost:5173.

Para rodar cada um separadamente:

```bash
npm run dev -w backend
npm run dev -w frontend
```

### Build de produção

```bash
npm run build   # gera frontend/dist
npm run start   # sobe o backend
```

## Contrato de API

Todas as rotas abaixo estão sob `/api`.

| Método | Rota | Auth | Descrição |
|---|---|---|---|
| POST | `/auth/register` | — | Cria conta (bcrypt) |
| POST | `/auth/login` | — | Login, define cookie JWT |
| POST | `/auth/logout` | — | Limpa o cookie |
| GET | `/auth/me` | cookie | Usuário autenticado |
| GET/PATCH | `/users/me` | obrigatória | Perfil |
| POST | `/pedidos` | opcional | Cria pedido, gera código de rastreio |
| GET | `/pedidos` | obrigatória | Lista pedidos do usuário logado |
| GET | `/pedidos/:codigo` | — | Detalhe de um pedido |
| POST/GET | `/pedidos/:codigo/pagamento` | — | Pagamento (simulado) |
| GET | `/rastreamento/:codigo` | — | Timeline de rastreamento (simulada) |
| GET | `/fretes?origem=&destino=` | — | Consulta de fretes históricos |
| GET/POST/PUT/DELETE | `/clientes[/:id]` | obrigatória | CRUD administrativo de clientes |
| POST | `/contato` | — | Mensagem de contato |

## O que é simulado

- **Pagamento**: aprovação simulada (~90% de sucesso), sem gateway real.
- **Rastreamento/geolocalização**: a timeline de status é gerada de forma determinística no momento da criação do pedido, a partir da UF de origem/destino — sem chamada a nenhuma API externa de mapas ou geocoding.

## Banco de dados

SQLite via `better-sqlite3`, arquivo local em `backend/src/db/data/rastreamento.db` (gitignored, criado automaticamente no primeiro boot). Migrations em `backend/src/db/migrations/`, aplicadas automaticamente ao iniciar o servidor.
