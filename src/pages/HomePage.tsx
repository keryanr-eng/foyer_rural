import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import HeroSlider from '../components/home/HeroSlider';
import QuickStats from '../components/home/QuickStats';
import CategoryGrid from '../components/home/CategoryGrid';
import LatestNews from '../components/home/LatestNews';
import SectionTitle from '../components/ui/SectionTitle';
import Button from '../components/ui/Button';
import './HomePage.css';

const HomePage: React.FC = () => {
  useDocumentTitle();

  return (
    <div className="home-page">
      <HeroSlider />

      <section className="section">
        <div className="container">
          <QuickStats />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle subtitle="Plus de 24 activités pour tous les âges et tous les goûts">
            Nos Activités
          </SectionTitle>
          <CategoryGrid />
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <SectionTitle>Actualités</SectionTitle>
          <LatestNews />
          <div className="home-page__news-cta">
            <Button variant="outline" href="/actualites">
              Toutes les actualités
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
