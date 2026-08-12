import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/auth/Login';
import CriarConta from './pages/auth/CriarConta';
import Conta from './pages/auth/Conta';
import AdminClientes from './pages/admin/AdminClientes';
import CriarPedido from './pages/pedidos/CriarPedido';
import Pagamento from './pages/pedidos/Pagamento';
import ConfirmacaoPagamento from './pages/pedidos/ConfirmacaoPagamento';
import MeusPedidos from './pages/pedidos/MeusPedidos';
import Rastreamento from './pages/rastreamento/Rastreamento';
import Frete from './pages/frete/Frete';
import ResultadosFrete from './pages/frete/ResultadosFrete';
import Sobre from './pages/institucional/Sobre';
import Servicos from './pages/institucional/Servicos';
import Suporte from './pages/institucional/Suporte';
import Contato from './pages/institucional/Contato';
import Faq from './pages/institucional/Faq';
import SobreAEmpresa from './pages/institucional/SobreAEmpresa';
import Fundacao from './pages/institucional/Fundacao';
import Missao from './pages/institucional/Missao';
import Valores from './pages/institucional/Valores';
import MarcosImportantes from './pages/institucional/MarcosImportantes';
import NossosCompromissos from './pages/institucional/NossosCompromissos';
import PoliticaDeQualidade from './pages/institucional/PoliticaDeQualidade';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="criar-conta" element={<CriarConta />} />
            <Route path="rastreamento" element={<Rastreamento />} />
            <Route path="frete" element={<Frete />} />
            <Route path="frete/resultados" element={<ResultadosFrete />} />
            <Route path="pedidos/novo" element={<CriarPedido />} />
            <Route path="pedidos/:codigo/pagamento" element={<Pagamento />} />
            <Route path="pedidos/:codigo/confirmacao" element={<ConfirmacaoPagamento />} />

            <Route path="sobre" element={<Sobre />} />
            <Route path="servicos" element={<Servicos />} />
            <Route path="suporte" element={<Suporte />} />
            <Route path="contato" element={<Contato />} />
            <Route path="perguntas-frequentes" element={<Faq />} />
            <Route path="sobre-a-empresa" element={<SobreAEmpresa />} />
            <Route path="fundacao" element={<Fundacao />} />
            <Route path="missao" element={<Missao />} />
            <Route path="valores" element={<Valores />} />
            <Route path="marcos-importantes" element={<MarcosImportantes />} />
            <Route path="nossos-compromissos" element={<NossosCompromissos />} />
            <Route path="politica-de-qualidade" element={<PoliticaDeQualidade />} />

            <Route element={<ProtectedRoute />}>
              <Route path="conta" element={<Conta />} />
              <Route path="pedidos" element={<MeusPedidos />} />
              <Route path="admin/clientes" element={<AdminClientes />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
