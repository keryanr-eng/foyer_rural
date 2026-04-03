import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Button from '../components/ui/Button';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useDocumentTitle('Page non trouvée');

  return (
    <div className="not-found section">
      <div className="container not-found__content">
        <span className="not-found__code">404</span>
        <h1>Page non trouvée</h1>
        <p>La page que vous cherchez n'existe pas ou a été déplacée.</p>
        <Button href="/" variant="primary">
          Retour à l'accueil
        </Button>
      </div>
    </div>
  );
}
