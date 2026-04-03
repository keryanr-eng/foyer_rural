import { Link } from 'react-router-dom';
import type { Activity } from '../../types';
import { getCategoryById } from '../../data/categories';
import { getActivityImage } from '../../data/images';
import Badge from '../ui/Badge';
import './ActivityCard.css';

interface ActivityCardProps {
  activity: Activity;
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  const category = getCategoryById(activity.category);
  const categoryColor = category?.color ?? 'var(--color-primary)';
  const categoryName = category?.name ?? '';
  const image = getActivityImage(activity.slug, activity.category);

  return (
    <Link to={`/activites/${activity.slug}`} className="activity-card__link">
      <div className="activity-card">
        <div className="activity-card__image-wrap">
          <img
            src={image}
            alt={activity.name}
            className="activity-card__image"
            loading="lazy"
          />
          <div
            className="activity-card__image-overlay"
            style={{ backgroundColor: categoryColor }}
          />
          <div className="activity-card__badge-float">
            <Badge label={categoryName} color={categoryColor} size="sm" />
          </div>
        </div>
        <div className="activity-card__content">
          <h3 className="activity-card__name">{activity.name}</h3>
          <div className="activity-card__tags">
            {activity.audience.map((tag) => (
              <span key={tag} className="activity-card__tag">
                {tag}
              </span>
            ))}
          </div>
          <div className="activity-card__footer">
            <span className="activity-card__price">{activity.price}</span>
            <span className="activity-card__instructor">
              {activity.instructor}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
