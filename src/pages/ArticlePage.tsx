import { Link, useParams } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getArticleBySlug } from '../data/articles';
import './ArticlePage.css';

const MONTHS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

function formatDateFr(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  useDocumentTitle(article?.title ?? 'Article non trouvé');

  if (!article) {
    return (
      <div className="article-page section">
        <div className="container article-page__content">
          <h1>Article non trouvé</h1>
          <p>Cet article n'existe pas ou a été déplacé.</p>
          <Link to="/actualites" className="article-page__back">
            ← Retour aux actualités
          </Link>
        </div>
      </div>
    );
  }

  const paragraphs = article.content.split('\n\n').filter(Boolean);

  return (
    <div className="article-page section">
      <div className="container article-page__content">
        <Link to="/actualites" className="article-page__back">
          ← Retour aux actualités
        </Link>

        <span className="article-page__date">{formatDateFr(article.date)}</span>
        <h1 className="article-page__title">{article.title}</h1>

        <div className="article-page__body">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
