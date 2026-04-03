import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'danse',
    name: 'Danse',
    color: '#ba154f',
    icon: '💃',
    description: 'Swing, Modern\'Jazz, Classique, Claquettes, Ragga et plus encore',
  },
  {
    id: 'gym',
    name: 'Gym & Relaxation',
    color: '#1ebedb',
    icon: '🧘',
    description: 'Yoga, Pilates, Fitness, Taï Chi, Sophrologie',
  },
  {
    id: 'sports',
    name: 'Sports',
    color: '#ba1521',
    icon: '🏸',
    description: 'Badminton, Tir à l\'Arc, GRS, Taekwondo, Gymnastique',
  },
  {
    id: 'art',
    name: 'Ateliers d\'Art',
    color: '#8ebe8a',
    icon: '🎨',
    description: 'Peinture, BD-Manga, Couture, Encadrement, Arts du Cirque',
  },
  {
    id: 'culture',
    name: 'Culture & Loisirs',
    color: '#fa7408',
    icon: '🎭',
    description: 'Théâtre, Chorale, Histoire de l\'Art, Informatique, Anglais',
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
