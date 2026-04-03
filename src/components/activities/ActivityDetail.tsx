import { Link } from 'react-router-dom';
import type { Activity } from '../../types';
import { getCategoryById } from '../../data/categories';
import { getActivityImage } from '../../data/images';
import Badge from '../ui/Badge';
import './ActivityDetail.css';

interface ActivityDetailProps {
  activity: Activity;
}

export default function ActivityDetail({ activity }: ActivityDetailProps) {
  const category = getCategoryById(activity.category);
  const categoryColor = category?.color ?? 'var(--color-primary)';
  const categoryName = category?.name ?? '';
  const image = getActivityImage(activity.slug, activity.category);

  return (
    <article className="activity-detail">
      <Link to="/activites" className="activity-detail__back">
        ← Retour aux activités
      </Link>

      <div className="activity-detail__hero">
        <img
          src={image}
          alt={activity.name}
          className="activity-detail__hero-image"
        />
        <div
          className="activity-detail__hero-overlay"
          style={{ backgroundColor: categoryColor }}
        />
      </div>

      <div className="activity-detail__header">
        <Badge label={categoryName} color={categoryColor} size="md" />
        <h1 className="activity-detail__title">{activity.name}</h1>
      </div>

      <p className="activity-detail__description">{activity.description}</p>

      <div className="activity-detail__grid">
        <div className="activity-detail__item">
          <span className="activity-detail__label">Instructeur</span>
          <span className="activity-detail__value">{activity.instructor}</span>
        </div>

        <div className="activity-detail__item">
          <span className="activity-detail__label">Horaires</span>
          <ul className="activity-detail__schedule-list">
            {activity.schedule.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </div>

        <div className="activity-detail__item">
          <span className="activity-detail__label">Tarif</span>
          <span className="activity-detail__value activity-detail__value--price">
            {activity.price}
          </span>
        </div>

        <div className="activity-detail__item">
          <span className="activity-detail__label">Lieu</span>
          <span className="activity-detail__value">{activity.location}</span>
        </div>

        <div className="activity-detail__item">
          <span className="activity-detail__label">Public</span>
          <div className="activity-detail__audience-tags">
            {activity.audience.map((tag) => (
              <span key={tag} className="activity-detail__audience-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {activity.ageMin != null && (
          <div className="activity-detail__item">
            <span className="activity-detail__label">Âge minimum</span>
            <span className="activity-detail__value">
              {activity.ageMin} ans
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
