const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const { attachUser } = require('./middleware/auth');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./modules/auth/auth.routes');
const usersRoutes = require('./modules/users/users.routes');
const pedidosRoutes = require('./modules/pedidos/pedidos.routes');
const rastreamentoRoutes = require('./modules/rastreamento/rastreamento.routes');
const fretesRoutes = require('./modules/fretes/fretes.routes');
const clientesRoutes = require('./modules/clientes/clientes.routes');
const contatoRoutes = require('./modules/contato/contato.routes');

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(attachUser);

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/pedidos', pedidosRoutes);
app.use('/api/rastreamento', rastreamentoRoutes);
app.use('/api/fretes', fretesRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/contato', contatoRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
