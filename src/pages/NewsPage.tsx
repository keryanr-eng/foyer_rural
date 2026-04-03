import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { articles } from '../data/articles';
import { articleImages } from '../data/images';
import SectionTitle from '../components/ui/SectionTitle';
import './NewsPage.css';

const MONTHS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

function formatDateFr(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export default function NewsPage() {
  useDocumentTitle('Actualités');

  const sorted = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <div className="news-page section">
      <div className="container">
        <SectionTitle subtitle="Suivez la vie de l'association">
          Actualités
        </SectionTitle>

        <div className="news-page__list">
          {sorted.map((article) => (
            <Link
              key={article.slug}
              to={`/actualites/${article.slug}`}
              className="news-page__card-link"
            >
              <article className="news-page__card">
                {articleImages[article.slug] && (
                  <div className="news-page__image-wrap">
                    <img
                      src={articleImages[article.slug]}
                      alt={article.title}
                      className="news-page__image"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="news-page__body">
                  <time className="news-page__date" dateTime={article.date}>
                    {formatDateFr(article.date)}
                  </time>
                  <h3 className="news-page__title">{article.title}</h3>
                  <p className="news-page__excerpt">{article.excerpt}</p>
                  <span className="news-page__link">Lire la suite →</span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
