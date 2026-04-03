import type { Activity } from '../types';

export const activities: Activity[] = [
  // ── DANSE ──
  {
    slug: 'swing-lindy-hop',
    name: 'Swing Lindy Hop',
    category: 'danse',
    description:
      'Plongez dans la musique swing des années 20-30 et 40 avec des mouvements de solo jazz et charleston dynamiques. Pas besoin de partenaire ! Venez découvrir les pas de base en solo et les chorégraphies de groupe dans une ambiance conviviale.',
    audience: ['Adultes'],
    instructor: 'Mélody BELTRAN',
    schedule: ['Lundi 19h30-20h30 (Intermédiaires)', 'Lundi 20h30-21h30 (Débutants)'],
    price: '175€/an',
    location: 'École des Pilettes',
  },
  {
    slug: 'ragga-reggaeton',
    name: 'Ragga – Reggaeton',
    category: 'danse',
    description:
      'Un melting pot de danses africaines et latines mêlant Hip-Hop, Break et influences caribéennes. Des cours énergiques et festifs pour tous les niveaux.',
    audience: ['Ados (14-18 ans)', 'Adultes'],
    ageMin: 9,
    instructor: 'Clara REYNE',
    schedule: ['Mardi (horaires selon niveau)'],
    price: '200€/an',
    location: 'Maison des Associations',
  },
  {
    slug: 'claquettes',
    name: 'Claquettes',
    category: 'danse',
    description:
      'Embarquez dans un univers ludique et créatif fait de sons et d\'alternance de tempos. Les claquettes allient danse et musique dans une discipline joyeuse et rythmée.',
    audience: ['Ados', 'Adultes'],
    ageMin: 8,
    instructor: 'Sophie MOURLAN',
    schedule: ['Horaires selon niveau'],
    price: '175-230€/an',
    location: 'Maison des Associations',
  },
  {
    slug: 'modernjazz',
    name: 'Modern\'Jazz',
    category: 'danse',
    description:
      'Du éveil corporel pour les plus jeunes à la technique avancée avec barre au sol, le Modern\'Jazz propose un apprentissage progressif de la danse jazz avec création chorégraphique.',
    audience: ['Enfants (dès 4 ans)', 'Ados', 'Adultes'],
    ageMin: 4,
    instructor: 'Aurélie ASSELIN-BOURRIT',
    schedule: ['Mercredi et Jeudi (horaires selon niveau)'],
    price: '150-230€/an',
    location: 'Maison des Associations',
  },
  {
    slug: 'danse-classique',
    name: 'Danse Classique',
    category: 'danse',
    description:
      'La danse classique est la base de toute danse. Elle développe la maîtrise corporelle, la technique et l\'élégance à travers un travail rigoureux et gratifiant.',
    audience: ['Enfants (dès 5 ans)', 'Ados', 'Adultes'],
    ageMin: 5,
    instructor: 'Aurélie ASSELIN-BOURRIT',
    schedule: ['Jeudi (horaires selon niveau)'],
    price: '175€/an',
    location: 'Maison des Associations',
  },
  {
    slug: 'hip-hop',
    name: 'Hip Hop',
    category: 'danse',
    description:
      'Découverte des différents styles de danse Hip Hop avec apprentissage des fondamentaux. Stages proposés pendant les week-ends et vacances scolaires.',
    audience: ['Tous niveaux'],
    instructor: 'Intervenant variable',
    schedule: ['Stages week-ends et vacances'],
    price: 'Selon stage',
    location: 'Maison des Associations',
  },

  // ── GYM & RELAXATION ──
  {
    slug: 'ateliers-fitness',
    name: 'Ateliers Fitness',
    category: 'gym',
    description:
      'HIIT et circuit training alternant travail musculaire intense et récupération active. Complété par du CAF (Cuisses Abdos Fessiers) pour un renforcement complet du bas du corps.',
    audience: ['Adultes'],
    instructor: 'Julien QUEYREIX',
    schedule: ['Mardi soir', 'Jeudi soir'],
    price: '175€/an',
    location: 'École des Pilettes',
  },
  {
    slug: 'hatha-yoga',
    name: 'Hatha Yoga Dynamique',
    category: 'gym',
    description:
      'Un yoga basé sur l\'alignement du corps et du souffle pour un équilibre corps-esprit. Pratique dynamique accessible à tous les niveaux.',
    audience: ['Adultes'],
    instructor: 'Audrey MARIN',
    schedule: ['Plusieurs créneaux disponibles'],
    price: '200-290€/an',
    location: 'Maison des Associations',
  },
  {
    slug: 'yoga',
    name: 'Yoga (tradition Desikachar)',
    category: 'gym',
    description:
      'Cours de yoga dans la tradition indienne de TVK Desikachar, alliant posture, respiration et méditation. Professeure diplômée de l\'Institut Français du Yoga.',
    audience: ['Adultes'],
    instructor: 'Catherine HENRY',
    schedule: ['Mercredi 18h30-20h00', 'Mercredi 20h15-21h45'],
    price: '230€/an',
    location: 'École des Pilettes',
  },
  {
    slug: 'tai-chi-qi-gong',
    name: 'Taï Chi – Qi Gong',
    category: 'gym',
    description:
      'Arts énergétiques chinois alliant mouvements lents, respiration profonde et concentration. Une pratique douce et méditative pour l\'équilibre intérieur.',
    audience: ['Adultes'],
    instructor: 'Olivier CHAZOT',
    schedule: ['Mercredi 19h15-20h30 (Avancés)', 'Samedi 9h30-10h45 (Débutants)'],
    price: '200€/an',
    location: 'Maison des Associations',
  },
  {
    slug: 'pilates',
    name: 'Pilates – Gym Dynamique',
    category: 'gym',
    description:
      'Le Pilates développe la posture et l\'équilibre. Complété par de la gym dynamique en musique avec petit matériel pour un travail complet et tonique.',
    audience: ['Adultes'],
    instructor: 'Virginie ATTARD',
    schedule: ['Plusieurs créneaux disponibles'],
    price: '175-230€/an',
    location: 'Maison des Associations',
  },
  {
    slug: 'gym-volontaire',
    name: 'Gym Volontaire',
    category: 'gym',
    description:
      'Activité de remise en forme pour hommes et femmes dans une ambiance énergique et conviviale. Travail complet avec musique entraînante.',
    audience: ['Adultes'],
    instructor: 'Virginie ATTARD',
    schedule: ['Vendredi 18h00-19h00'],
    price: '170€/an',
    location: 'École des Pilettes',
  },
  {
    slug: 'sophrologie',
    name: 'Sophrologie',
    category: 'gym',
    description:
      'La sophrologie favorise un bon équilibre entre le corps, le mental et les émotions. Séances thématiques : respiration, conscience corporelle, sommeil, pleine conscience.',
    audience: ['Adultes'],
    instructor: 'Catherine BOURGOGNE',
    schedule: ['Séances mensuelles'],
    price: '15€/séance',
    location: 'Maison des Associations',
  },

  // ── SPORTS ──
  {
    slug: 'badminton',
    name: 'Badminton',
    category: 'sports',
    description:
      'Pratique libre de détente et de loisir dans une ambiance sportive et conviviale. Ouvert à tous les niveaux à partir de 11 ans.',
    audience: ['Ados', 'Adultes'],
    ageMin: 11,
    instructor: 'Jérôme CATEAU',
    schedule: ['Lundi 20h30-22h30', 'Mercredi 20h00-22h00'],
    price: '70€/an',
    location: 'Centre Communal des Rencontres',
  },
  {
    slug: 'tir-a-larc',
    name: 'Tir à l\'Arc',
    category: 'sports',
    description:
      'Sport ancestral d\'adresse et d\'habileté, le tir à l\'arc est une activité conviviale et intergénérationnelle. Maîtrise de soi, respect des règles et concentration sont au programme.',
    audience: ['Ados', 'Adultes'],
    ageMin: 10,
    instructor: 'Encadrement club',
    schedule: ['Horaires selon niveau'],
    price: 'Nous consulter',
    location: 'Centre Communal des Rencontres',
  },
  {
    slug: 'grs',
    name: 'GRS',
    category: 'sports',
    description:
      'Discipline complète alliant souplesse, grâce et adresse. La Gymnastique Rythmique se pratique en musique avec des accessoires : cerceau, ballon, massues, ruban et corde.',
    audience: ['Enfants (dès 3 ans)', 'Ados', 'Compétition'],
    ageMin: 3,
    instructor: 'Lucille LAFOND',
    schedule: ['Plusieurs créneaux selon âge et niveau'],
    price: '150-350€/an',
    location: 'Centre Communal des Rencontres',
  },
  {
    slug: 'taekwondo',
    name: 'Taekwondo',
    category: 'sports',
    description:
      'Discipline olympique depuis 2000, le Taekwondo développe le corps et l\'esprit. Art martial coréen accessible dès 4 ans avec des cours adaptés à chaque tranche d\'âge.',
    audience: ['Enfants (dès 4 ans)', 'Ados', 'Adultes'],
    ageMin: 4,
    instructor: 'Ana KAREN & Daniel FORMICHI',
    schedule: ['Horaires selon âge'],
    price: '260-290€/an',
    location: 'Maison des Associations',
  },
  {
    slug: 'gym-sol-agres',
    name: 'Gym Sol Agrès',
    category: 'sports',
    description:
      'Initiation à la gymnastique avec découverte des agrès : sol, poutre, barres et saut. Développe la motricité, la coordination et la confiance en soi.',
    audience: ['Enfants'],
    instructor: 'Solène GONZALEZ',
    schedule: ['Mercredi (horaires selon âge)'],
    price: '170-220€/an',
    location: 'Centre Communal des Rencontres',
  },

  // ── ATELIERS D'ART ──
  {
    slug: 'arts-plastiques',
    name: 'Arts Plastiques',
    category: 'art',
    description:
      'Atelier ludique explorant le dessin, la peinture, les pastels, les collages et le pop-up. Découverte de la sensibilité culturelle à travers différentes techniques et mouvements artistiques.',
    audience: ['Enfants (dès 8 ans)', 'Ados'],
    ageMin: 8,
    instructor: 'Nathalie SIE',
    schedule: ['Stages vacances'],
    price: 'Selon stage',
    location: 'Maison des Associations',
  },
  {
    slug: 'peinture',
    name: 'Peinture',
    category: 'art',
    description:
      'Espace d\'apprentissage des techniques allant du dessin au crayon à la peinture à l\'huile, en passant par la perspective, les fusains, les sanguines, les pastels et l\'acrylique.',
    audience: ['Ados', 'Adultes'],
    instructor: 'Linette CAJOU',
    schedule: ['Horaires selon niveau'],
    price: '245€/an',
    location: 'Espace Culturel François Rabelais',
  },
  {
    slug: 'bd-manga',
    name: 'BD – Manga',
    category: 'art',
    description:
      'Atelier de dessin pour se familiariser avec les bases de la BD et du Manga : narration visuelle, styles Comics, Franco-Belge et Manga japonais.',
    audience: ['Enfants (7-10 ans)', 'Ados (11-18 ans)'],
    ageMin: 7,
    instructor: 'Thomas BALARD',
    schedule: ['Lundi 17h30-19h00 (7-10 ans)', 'Lundi 19h00-20h30 (11-18 ans)'],
    price: '230€/an',
    location: 'Espace Culturel François Rabelais',
  },
  {
    slug: 'couture',
    name: 'Couture',
    category: 'art',
    description:
      'Atelier ouvert aux débutants comme aux confirmés pour apprendre les techniques de couture dans un cadre convivial. Liberté de réaliser vos projets personnels.',
    audience: ['Adultes'],
    instructor: 'Pascale ANGLEVIEL',
    schedule: ['Mercredi 9h30-11h30', 'Jeudi 18h30-20h30'],
    price: '245€/an',
    location: 'Espace Culturel François Rabelais',
  },
  {
    slug: 'encadrement',
    name: 'Encadrement',
    category: 'art',
    description:
      'Art décoratif enseignant de multiples techniques d\'encadrement sur différents supports. Atelier bimensuel dans une ambiance créative et chaleureuse.',
    audience: ['Adultes'],
    instructor: 'Monique MONNET & Patricia GAILLARD',
    schedule: ['Lundi 14h00-17h30 (tous les 15 jours)'],
    price: '60€/an',
    location: 'Espace Culturel François Rabelais',
  },
  {
    slug: 'arts-du-cirque',
    name: 'Arts du Cirque',
    category: 'art',
    description:
      'Découverte des arts du cirque : équilibre, jonglage, acrobaties et expression scénique. Un atelier ludique et complet pour développer la motricité et la créativité.',
    audience: ['Enfants (3-5 ans)', 'Enfants (6-10 ans)'],
    ageMin: 3,
    instructor: 'Thibault FRAISSE',
    schedule: ['Mercredi (horaires selon âge)'],
    price: '170€/an',
    location: 'Centre Communal des Rencontres',
  },

  // ── CULTURE & LOISIRS ──
  {
    slug: 'theatre',
    name: 'Théâtre',
    category: 'culture',
    description:
      'Travail sur le corps, la voix, la diction et les émotions. Création d\'un spectacle tout au long de l\'année pour apprendre en s\'amusant et partager sur scène.',
    audience: ['Enfants (Primaire)', 'Ados (Collège)', 'Adultes'],
    instructor: 'Aurélia DAVID',
    schedule: ['Horaires selon niveau'],
    price: '175-230€/an',
    location: 'Espace Culturel François Rabelais',
  },
  {
    slug: 'histoire-de-lart',
    name: 'Histoire de l\'Art',
    category: 'culture',
    description:
      'Atelier du Regard : cours mensuel pour former son regard, découvrir la vie des artistes. Peinture, sculpture, architecture, arts décoratifs. 12 participants maximum.',
    audience: ['Adultes'],
    instructor: 'Isabelle MAS',
    schedule: ['3 créneaux horaires disponibles (mensuel)'],
    price: '135€/an',
    location: 'Espace Culturel François Rabelais',
  },
  {
    slug: 'informatique',
    name: 'Informatique',
    category: 'culture',
    description:
      'Aide individuelle pour progresser sur ordinateur, logiciels et web. Apportez votre ordinateur portable pour un accompagnement personnalisé.',
    audience: ['Adultes'],
    instructor: 'Jean-Paul ZEMMOUR & Marie-George JOUGLET',
    schedule: ['Vendredi (tous les 15 jours)'],
    price: '35€/an',
    location: 'Espace Culturel François Rabelais',
  },
  {
    slug: 'chorale-gospel',
    name: 'Chorale',
    category: 'culture',
    description:
      'Ouvert à toutes et tous quel que soit votre niveau. Chanson française et internationale dans une ambiance chaleureuse. Aucun besoin de lire une partition.',
    audience: ['Tout public'],
    instructor: 'Nora GÜNTHER',
    schedule: ['Horaires hebdomadaires'],
    price: '200€/an',
    location: 'Espace Culturel François Rabelais',
  },
  {
    slug: 'anglais',
    name: 'Anglais',
    category: 'culture',
    description:
      'Un moment d\'apprentissage et de partage autour de la pratique linguistique et la découverte de la culture anglaise. Ambiance détendue et conviviale.',
    audience: ['Adultes'],
    instructor: 'Jacqueline CHAN DENTONI',
    schedule: ['Mardi 10h00-11h00'],
    price: '170€/an',
    location: 'Espace Culturel François Rabelais',
  },
];

export function getActivityBySlug(slug: string): Activity | undefined {
  return activities.find((a) => a.slug === slug);
}

export function getActivitiesByCategory(categoryId: string): Activity[] {
  return activities.filter((a) => a.category === categoryId);
}
