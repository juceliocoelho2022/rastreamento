require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

if (!process.env.JWT_SECRET) {
  console.error('[server] JWT_SECRET não definido. Copie backend/.env.example para backend/.env e configure um segredo.');
  process.exit(1);
}

require('./db'); // runs pending migrations before the app starts handling requests
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
