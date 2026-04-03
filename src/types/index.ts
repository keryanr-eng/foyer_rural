export type CategoryId = 'danse' | 'gym' | 'sports' | 'art' | 'culture';

export interface Category {
  id: CategoryId;
  name: string;
  color: string;
  icon: string;
  description: string;
}

export interface Activity {
  slug: string;
  name: string;
  category: CategoryId;
  description: string;
  audience: string[];
  ageMin?: number;
  instructor: string;
  schedule: string[];
  price: string;
  location: string;
  image?: string;
}

export interface Location {
  id: string;
  name: string;
  address?: string;
  activities: string[];
}

export interface Article {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image?: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface AgendaEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  location?: string;
  description: string;
}
