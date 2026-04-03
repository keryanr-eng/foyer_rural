import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getActivityBySlug } from '../data/activities';
import ActivityDetail from '../components/activities/ActivityDetail';
import './ActivityPage.css';

const ActivityPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const activity = slug ? getActivityBySlug(slug) : undefined;

  useDocumentTitle(activity?.name);

  if (!activity) {
    return (
      <main className="activity-page section">
        <div className="container">
          <div className="activity-page__not-found">
            <h1>Activit&eacute; non trouv&eacute;e</h1>
            <p>Cette activit&eacute; n&rsquo;existe pas ou a &eacute;t&eacute; retir&eacute;e.</p>
            <Link to="/activites" className="activity-page__back-link">
              &larr; Retour aux activit&eacute;s
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="activity-page section">
      <div className="container">
        <ActivityDetail activity={activity} />
      </div>
    </main>
  );
};

export default ActivityPage;
