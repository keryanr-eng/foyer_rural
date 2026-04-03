import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { associationHeroImage } from '../data/images';
import SectionTitle from '../components/ui/SectionTitle';
import Card from '../components/ui/Card';
import './AssociationPage.css';

const values = [
  {
    title: 'Éducation populaire',
    description: 'Rendre la culture et les loisirs accessibles à tous',
  },
  {
    title: 'Laïcité',
    description: 'Une association ouverte, apolitique et respectueuse',
  },
  {
    title: 'Convivialité',
    description: 'Un lieu de rencontres et de partage entre générations',
  },
  {
    title: 'Autonomie',
    description: 'Encourager l\'initiative et la participation de chacun',
  },
];

export default function AssociationPage() {
  useDocumentTitle('Association');

  return (
    <div className="association-page">
      {/* Hero banner */}
      <div
        className="association-hero"
        style={{ backgroundImage: `url(${associationHeroImage})` }}
      >
        <div className="association-hero__overlay" />
        <div className="container association-hero__inner">
          <h1 className="association-hero__title">L'Association</h1>
        </div>
      </div>

      {/* Main content */}
      <section className="section">
        <div className="container association-content">
          <h2 className="association-content__title">
            Le Foyer Rural de Saint-Georges-d'Orques
          </h2>
          <p className="association-content__text">
            Le Foyer Rural de Saint-Georges-d'Orques œuvre au cœur du village
            depuis plus de 50 ans pour promouvoir le sport, la culture et les
            loisirs. Notre association regroupe environ 650 adhérents et 14
            bénévoles proposant 24 activités accessibles à tous dans un cadre
            convivial et solidaire.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="section section--warm">
        <div className="container">
          <SectionTitle>Nos Valeurs</SectionTitle>
          <div className="values-grid">
            {values.map((value) => (
              <Card key={value.title} hoverable={false} className="value-card">
                <h3 className="value-card__title">{value.title}</h3>
                <p className="value-card__description">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="section">
        <div className="container association-content">
          <SectionTitle>Notre Histoire</SectionTitle>
          <p className="association-content__text">
            Constituée sous le régime de la Loi 1901 depuis 1973, l'association
            est affiliée à la Fédération des Foyers Ruraux et bénéficie de
            l'agrément Sport et Éducation Populaire du ministère de la Jeunesse
            et des Sports.
          </p>
        </div>
      </section>
    </div>
  );
}
