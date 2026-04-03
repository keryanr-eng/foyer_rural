import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { activities, getActivitiesByCategory } from '../data/activities';
import SectionTitle from '../components/ui/SectionTitle';
import ActivityFilter from '../components/activities/ActivityFilter';
import ActivityCard from '../components/activities/ActivityCard';
import './ActivitiesPage.css';

const ActivitiesPage: React.FC = () => {
  useDocumentTitle('Activités');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('cat') || null;

  const handleCategoryChange = (categoryId: string | null) => {
    if (categoryId) {
      setSearchParams({ cat: categoryId });
    } else {
      setSearchParams({});
    }
  };

  const filtered = activeCategory
    ? getActivitiesByCategory(activeCategory)
    : activities;

  return (
    <main className="activities-page section">
      <div className="container">
        <SectionTitle subtitle="Découvrez nos 24 activités sportives, artistiques et culturelles">
          Nos Activités
        </SectionTitle>

        <ActivityFilter
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />

        <p className="activities-page__count">
          {filtered.length} activité{filtered.length > 1 ? 's' : ''}
        </p>

        {filtered.length === 0 ? (
          <p className="activities-page__empty">
            Aucune activité dans cette catégorie
          </p>
        ) : (
          <div className="activities-page__grid">
            {filtered.map((activity) => (
              <ActivityCard key={activity.slug} activity={activity} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default ActivitiesPage;
