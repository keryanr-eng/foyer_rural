import type { Location } from '../types';

export const locations: Location[] = [
  {
    id: 'foyer-rural',
    name: 'Foyer Rural',
    address: '1 Rue des Lavandières, 34680 Saint-Georges-d\'Orques',
    activities: [],
  },
  {
    id: 'centre-communal',
    name: 'Centre Communal des Rencontres (Les Combes)',
    activities: ['tir-a-larc', 'grs', 'badminton', 'gym-sol-agres', 'arts-du-cirque'],
  },
  {
    id: 'espace-rabelais',
    name: 'Espace Culturel François Rabelais',
    activities: ['couture', 'encadrement', 'bd-manga', 'theatre', 'chorale-gospel', 'anglais', 'histoire-de-lart'],
  },
  {
    id: 'ecole-pilettes',
    name: 'École des Pilettes',
    activities: ['ateliers-fitness', 'gym-volontaire', 'yoga', 'swing-lindy-hop'],
  },
  {
    id: 'maison-associations',
    name: 'Maison des Associations',
    activities: ['modernjazz', 'danse-classique', 'claquettes', 'ragga-reggaeton', 'hatha-yoga', 'pilates', 'tai-chi-qi-gong', 'taekwondo'],
  },
];
