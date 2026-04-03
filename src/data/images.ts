/**
 * Images centralisées — Unsplash (libres de droits)
 * On utilise les paramètres w/h/fit pour optimiser les tailles.
 */

// ── Hero ──
export const heroImage =
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400&h=600&fit=crop&crop=faces';
// Groupe d'amis souriant — ambiance conviviale

// ── Catégories ──
export const categoryImages: Record<string, string> = {
  danse:
    'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=600&h=400&fit=crop',
  // Cours de danse
  gym:
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop',
  // Yoga / relaxation
  sports:
    'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&h=400&fit=crop',
  // Sports / course
  art:
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop',
  // Peinture / atelier
  culture:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
  // Théâtre / scène
};

// ── Activités (une image par catégorie en fallback) ──
export const activityImages: Record<string, string> = {
  // Danse
  'swing-lindy-hop':
    'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=400&h=300&fit=crop',
  'ragga-reggaeton':
    'https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=400&h=300&fit=crop',
  claquettes:
    'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&h=300&fit=crop',
  modernjazz:
    'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=400&h=300&fit=crop',
  'danse-classique':
    'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=400&h=300&fit=crop',
  'hip-hop':
    'https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=400&h=300&fit=crop',

  // Gym
  'ateliers-fitness':
    'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop',
  'hatha-yoga':
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
  yoga:
    'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop',
  'tai-chi-qi-gong':
    'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop',
  pilates:
    'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop',
  'gym-volontaire':
    'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop',
  sophrologie:
    'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop',

  // Sports
  badminton:
    'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400&h=300&fit=crop',
  'tir-a-larc':
    'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&h=300&fit=crop',
  grs:
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop',
  taekwondo:
    'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=400&h=300&fit=crop',
  'gym-sol-agres':
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop',

  // Art
  'arts-plastiques':
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=300&fit=crop',
  peinture:
    'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=300&fit=crop',
  'bd-manga':
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=300&fit=crop',
  couture:
    'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=300&fit=crop',
  encadrement:
    'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=300&fit=crop',
  'arts-du-cirque':
    'https://images.unsplash.com/photo-1503457574462-bd27054394c1?w=400&h=300&fit=crop',

  // Culture
  theatre:
    'https://images.unsplash.com/photo-1503095396549-807759245b35?w=400&h=300&fit=crop',
  'histoire-de-lart':
    'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=300&fit=crop',
  informatique:
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
  'chorale-gospel':
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
  anglais:
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
};

// ── Articles ──
export const articleImages: Record<string, string> = {
  'mars-2026-lien-social':
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop',
  // Groupe de personnes
  'accompagnement-velo':
    'https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=600&h=400&fit=crop',
  // Vélo en plein air
  'nouvelle-equipe-2026':
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop',
  // Groupe souriant
  'belles-fetes-2025':
    'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=600&h=400&fit=crop',
  // Fêtes / lumières
  'passation-presidence':
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=400&fit=crop',
  // Réunion / assemblée
};

// ── Association ──
export const associationHeroImage =
  'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1400&h=500&fit=crop&crop=faces';
// Personnes rassemblées

// Fallback par catégorie pour les activités sans image spécifique
export function getActivityImage(slug: string, categoryId: string): string {
  return (
    activityImages[slug] ||
    categoryImages[categoryId] ||
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=300&fit=crop'
  );
}
