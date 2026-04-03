import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SectionTitle from '../components/ui/SectionTitle';
import Card from '../components/ui/Card';
import './AgendaPage.css';

const events = [
  {
    id: '1',
    date: '7 septembre 2026',
    title: 'Forum des Associations',
    description:
      'Venez découvrir toutes nos activités lors du forum annuel des associations de Saint-Georges-d\'Orques. Démonstrations, inscriptions et rencontres avec les animateurs.',
  },
  {
    id: '2',
    date: '20 juin 2026',
    title: 'Gala de Danse',
    description:
      'Spectacle de fin d\'année des sections danse du Foyer Rural. Modern\'Jazz, Classique, Claquettes, Swing et Ragga se retrouvent sur scène.',
  },
  {
    id: '3',
    date: '12 septembre 2026',
    title: 'Portes Ouvertes',
    description:
      'Journée portes ouvertes pour la rentrée 2026-2027. Essayez gratuitement les activités et rencontrez les équipes.',
  },
];

export default function AgendaPage() {
  useDocumentTitle('Agenda');

  return (
    <div className="agenda-page section">
      <div className="container">
        <SectionTitle subtitle="Les événements à venir">
          Agenda
        </SectionTitle>

        <div className="agenda-page__list">
          {events.map((event) => (
            <Card key={event.id} className="agenda-page__event" hoverable={false}>
              <div className="agenda-page__date-badge">
                <span>{event.date}</span>
              </div>
              <div className="agenda-page__event-content">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
