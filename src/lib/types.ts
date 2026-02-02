export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Sauce {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  personality: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  coordinates: { x: number; y: number };
  hours: string;
  phone: string;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
}

export interface StoryChapter {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
}

export interface PartnerFormData {
  name: string;
  email: string;
  phone: string;
  location: string;
  experience: string;
  message: string;
}