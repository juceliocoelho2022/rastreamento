import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const INSTITUCIONAL_LINKS = [
  { to: '/sobre-a-empresa', label: 'Sobre a Empresa' },
  { to: '/missao', label: 'Missão' },
  { to: '/valores', label: 'Valores' },
  { to: '/marcos-importantes', label: 'Marcos Importantes' },
  { to: '/nossos-compromissos', label: 'Nossos Compromissos' },
  { to: '/politica-de-qualidade', label: 'Política de Qualidade' },
  { to: '/fundacao', label: 'Fundação' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <img src="/img/logo-mini.png" alt="Track Brasil Express" />
          <span>Track Brasil Express</span>
        </Link>

        <button
          className="navbar-toggle"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>

        <nav className={`navbar-menu ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(false)}>
          <NavLink to="/servicos">Serviços</NavLink>
          <NavLink to="/rastreamento">Rastrear</NavLink>
          <NavLink to="/frete">Frete</NavLink>

          <div className="navbar-dropdown">
            <span>Pedidos ▾</span>
            <div className="navbar-dropdown-content">
              <NavLink to="/pedidos/novo">Criar Pedido</NavLink>
              <NavLink to="/pedidos">Meus Pedidos</NavLink>
            </div>
          </div>

          <div className="navbar-dropdown">
            <span>Institucional ▾</span>
            <div className="navbar-dropdown-content">
              {INSTITUCIONAL_LINKS.map((link) => (
                <NavLink key={link.to} to={link.to}>
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>

          <NavLink to="/suporte">Suporte</NavLink>
          <NavLink to="/contato">Contato</NavLink>

          {user ? (
            <div className="navbar-dropdown">
              <span>{user.name.split(' ')[0]} ▾</span>
              <div className="navbar-dropdown-content">
                <NavLink to="/conta">Meus Dados</NavLink>
                <button className="navbar-logout" onClick={() => logout()}>
                  Sair
                </button>
              </div>
            </div>
          ) : (
            <NavLink to="/login">Entrar</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
