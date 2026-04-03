import { Link } from 'react-router-dom';
import { articles } from '../../data/articles';
import { articleImages } from '../../data/images';
import './LatestNews.css';

const FRENCH_MONTHS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

function formatDateFr(dateStr: string): string {
  const date = new Date(dateStr);
  return `${date.getDate()} ${FRENCH_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export default function LatestNews() {
  const latestArticles = articles.slice(0, 3);

  return (
    <div className="latest-news">
      {latestArticles.map((article) => (
        <Link
          key={article.slug}
          to={`/actualites/${article.slug}`}
          className="latest-news__link-wrap"
        >
          <div className="latest-news__card">
            {articleImages[article.slug] && (
              <div className="latest-news__image-wrap">
                <img
                  src={articleImages[article.slug]}
                  alt={article.title}
                  className="latest-news__image"
                  loading="lazy"
                />
              </div>
            )}
            <div className="latest-news__body">
              <time className="latest-news__date" dateTime={article.date}>
                {formatDateFr(article.date)}
              </time>
              <h3 className="latest-news__title">{article.title}</h3>
              <p className="latest-news__excerpt">{article.excerpt}</p>
              <span className="latest-news__read-more">Lire la suite →</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
