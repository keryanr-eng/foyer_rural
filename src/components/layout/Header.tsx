import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { mainNavItems } from '../../data/navigation';
import MobileMenu from './MobileMenu';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header__inner container">
          <Link to="/" className="header__logo">
            <span className="header__logo-title">Foyer Rural</span>
            <span className="header__logo-subtitle">St Georges d'Orques</span>
          </Link>

          <nav className="header__nav" aria-label="Navigation principale">
            {mainNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `header__nav-link${isActive ? ' header__nav-link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            className="header__hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
          >
            <span className="header__hamburger-bar" />
            <span className="header__hamburger-bar" />
            <span className="header__hamburger-bar" />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
