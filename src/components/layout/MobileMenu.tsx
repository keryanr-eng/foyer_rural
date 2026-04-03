import { NavLink } from 'react-router-dom';
import { mainNavItems } from '../../data/navigation';
import './MobileMenu.css';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <div className={`mobile-menu${isOpen ? ' mobile-menu--open' : ''}`}>
      <button
        className="mobile-menu__close"
        onClick={onClose}
        aria-label="Fermer le menu"
      >
        <span className="mobile-menu__close-icon" aria-hidden="true">
          &times;
        </span>
      </button>

      <nav className="mobile-menu__nav" aria-label="Menu mobile">
        {mainNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `mobile-menu__link${isActive ? ' mobile-menu__link--active' : ''}`
            }
            onClick={onClose}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
