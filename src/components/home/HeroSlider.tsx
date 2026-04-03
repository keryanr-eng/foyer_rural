import { heroImage } from '../../data/images';
import Button from '../ui/Button';
import './HeroSlider.css';

export default function HeroSlider() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero__overlay" />
      <div className="hero__content">
        <h1 className="hero__title">Foyer Rural</h1>
        <p className="hero__subtitle">Saint-Georges-d'Orques</p>
        <p className="hero__tagline">
          Culture, Sports &amp; Loisirs depuis plus de 50 ans
        </p>
        <Button variant="secondary" href="/activites">
          Découvrir nos activités
        </Button>
      </div>
    </section>
  );
}
