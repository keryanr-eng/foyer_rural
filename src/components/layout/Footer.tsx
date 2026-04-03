import { Link } from 'react-router-dom';
import { mainNavItems } from '../../data/navigation';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__grid">
          {/* Column 1 - Contact */}
          <div className="footer__col">
            <h3 className="footer__heading">Foyer Rural</h3>
            <address className="footer__address">
              <p>Place de l'ancienne mairie</p>
              <p>34680 St Georges d'Orques</p>
            </address>
            <p className="footer__detail">
              <span aria-label="Telephone">Tel : 04.67.40.40.25</span>
            </p>
            <p className="footer__detail">Lun / Mer / Ven : 15h-19h</p>
            <p className="footer__detail">Mer : 10h-12h</p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="footer__col">
            <h3 className="footer__heading">Liens Rapides</h3>
            <ul className="footer__links">
              {mainNavItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Legal */}
          <div className="footer__col">
            <h3 className="footer__heading">Informations</h3>
            <ul className="footer__links">
              <li>
                <Link to="/mentions-legales" className="footer__link">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/conditions-generales" className="footer__link">
                  Conditions générales
                </Link>
              </li>
              <li>
                <Link to="/confidentialite" className="footer__link">
                  Confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container">
          <p className="footer__copyright">
            &copy; 2026 Foyer Rural de Saint-Georges-d'Orques
          </p>
        </div>
      </div>
    </footer>
  );
}
