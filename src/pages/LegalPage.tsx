import { useParams, Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { legalPages } from '../data/legal';
import './LegalPage.css';

type LegalSlug = keyof typeof legalPages;

function renderContent(content: string) {
  const lines = content.trim().split('\n');
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];
  let key = 0;

  function flushList() {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key++} className="legal-page__list">
          {listItems.map((item, i) => (
            <li key={i}>{renderBold(item)}</li>
          ))}
        </ul>,
      );
      listItems = [];
    }
  }

  function renderBold(text: string): React.ReactNode {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    if (parts.length === 1) return text;
    return parts.map((part, i) =>
      i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
    );
  }

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith('## ')) {
      flushList();
      elements.push(<h2 key={key++}>{trimmed.slice(3)}</h2>);
    } else if (trimmed.startsWith('- ')) {
      listItems.push(trimmed.slice(2));
    } else if (trimmed === '') {
      flushList();
    } else {
      flushList();
      elements.push(<p key={key++}>{renderBold(trimmed)}</p>);
    }
  }

  flushList();
  return elements;
}

export default function LegalPage() {
  const { slug } = useParams<{ slug: string }>();
  const page = slug ? legalPages[slug as LegalSlug] : undefined;

  useDocumentTitle(page?.title ?? 'Page non trouvée');

  if (!page) {
    return (
      <div className="legal-page section">
        <div className="container legal-page__content">
          <h1>Page non trouvée</h1>
          <Link to="/">← Retour à l'accueil</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="legal-page section">
      <div className="container legal-page__content">
        <h1>{page.title}</h1>
        <div className="legal-page__body">{renderContent(page.content)}</div>
      </div>
    </div>
  );
}
