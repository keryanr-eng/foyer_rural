import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import AssociationPage from './pages/AssociationPage';
import ActivitiesPage from './pages/ActivitiesPage';
import ActivityPage from './pages/ActivityPage';
import NewsPage from './pages/NewsPage';
import ArticlePage from './pages/ArticlePage';
import AgendaPage from './pages/AgendaPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/association" element={<AssociationPage />} />
        <Route path="/activites" element={<ActivitiesPage />} />
        <Route path="/activites/:slug" element={<ActivityPage />} />
        <Route path="/actualites" element={<NewsPage />} />
        <Route path="/actualites/:slug" element={<ArticlePage />} />
        <Route path="/agenda" element={<AgendaPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/:slug" element={<LegalPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
