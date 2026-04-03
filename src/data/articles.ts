import type { Article } from '../types';

export const articles: Article[] = [
  {
    slug: 'mars-2026-lien-social',
    title: 'Le Foyer Rural fait vivre le lien social',
    date: '2026-03-23',
    excerpt:
      'Le foyer rural, fort de ses 50 ans d\'existence et de ses 627 adhérents, propose une vingtaine d\'activités variées et fait vivre le lien social au cœur du village.',
    content: `Le Foyer Rural de Saint-Georges-d'Orques, fort de ses 50 ans d'existence et de ses 627 adhérents, œuvre chaque jour pour rendre culture et loisirs accessibles à tous.

L'association propose une vingtaine d'activités variées qui rassemblent petits et grands dans un esprit de convivialité et de partage.

En ce mois de mars 2026, le programme est riche : concerts, compétitions sportives et expositions rythment la vie de l'association. Ces événements témoignent de la vitalité du tissu associatif saint-georgien et de l'engagement des bénévoles qui font vivre ce lieu de rencontres au quotidien.`,
  },
  {
    slug: 'accompagnement-velo',
    title: 'Le Foyer Rural accompagne les jeunes à vélo',
    date: '2026-02-20',
    excerpt:
      'L\'association mobilise bénévoles et adhérents pour encadrer les CM2 lors de l\'opération "Bonheur à vélo", axée sur la sécurité cycliste.',
    content: `L'association mobilise bénévoles et adhérents pour encadrer les CM2 de l'école lors de l'opération "Bonheur à vélo".

Cette action a permis aux CM2 de participer à 3 sorties dans la commune durant février 2026, axées sur la sécurité cycliste en milieu péri-urbain.

Un bel exemple de l'engagement du Foyer Rural au-delà de ses activités habituelles, au service de la jeunesse et de la mobilité douce.`,
  },
  {
    slug: 'nouvelle-equipe-2026',
    title: 'Une nouvelle équipe et de nouvelles ambitions',
    date: '2026-01-05',
    excerpt:
      'La plus grande association saint-georgienne, avec ses 650 adhérents et 25 activités, accueille une nouvelle équipe dirigeante pleine d\'ambitions.',
    content: `La plus grande association saint-georgienne compte 650 adhérents disposant de 25 activités sportives, artistiques et culturelles.

Une nouvelle équipe dirigeante a été élue, portée par Émilie Chabanier à la présidence. Deux secrétaires salariées rejoignent le bureau pour renforcer l'organisation.

De nouvelles ambitions sont annoncées pour cette année, avec l'objectif de continuer à faire du Foyer Rural un lieu de partage, d'ouverture et de dynamisme pour tous les habitants de Saint-Georges-d'Orques.`,
  },
  {
    slug: 'belles-fetes-2025',
    title: 'Joyeuses fêtes de fin d\'année',
    date: '2025-12-19',
    excerpt:
      'Le Foyer Rural vous souhaite de très belles fêtes et reste un lieu de partage, de convivialité et de dynamisme.',
    content: `Le Foyer Rural vous souhaite de très belles fêtes de fin d'année !

L'association reste un lieu de partage, de convivialité et de dynamisme, où chacun peut s'épanouir à travers le sport, la culture et les loisirs.

Merci à tous nos adhérents, bénévoles et partenaires pour cette belle année. Rendez-vous en janvier pour de nouvelles aventures !`,
  },
  {
    slug: 'passation-presidence',
    title: 'Marina Dumonceaud passe la main',
    date: '2025-12-05',
    excerpt:
      'Avec 627 adhérents et 24 ateliers, le Foyer Rural vit un changement de présidence avec l\'élection d\'Émilie Chabanier.',
    content: `Lors de l'assemblée générale, le bilan est positif : 627 adhérents enregistrés en 2025 participent aux 24 ateliers d'activités sportives et artistiques.

Marina Dumonceaud, présidente sortante, passe la main après plusieurs années de service dévoué. Émilie Chabanier est élue à la présidence, portée par un projet ambitieux pour l'avenir de l'association.

Ce changement marque une nouvelle étape dans l'histoire du Foyer Rural, avec la volonté de moderniser l'association tout en préservant ses valeurs fondatrices.`,
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
