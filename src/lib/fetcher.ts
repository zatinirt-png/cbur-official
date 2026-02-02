import { Product, Sauce, Location, NewsItem, StoryChapter } from './types';
import { products } from '@/data/product';
import { sauces } from '@/data/sauces';
import { locations } from '@/data/location';
import { news } from '@/data/news';
import { storyChapters } from '@/data/storyContent';

// Mock delay to simulate API call
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchProducts = async (): Promise<Product[]> => {
  await delay(100);
  return products;
};

export const fetchSauces = async (): Promise<Sauce[]> => {
  await delay(100);
  return sauces;
};

export const fetchLocations = async (): Promise<Location[]> => {
  await delay(100);
  return locations;
};

export const fetchNews = async (): Promise<NewsItem[]> => {
  await delay(100);
  return news;
};

export const fetchNewsById = async (slug: string): Promise<NewsItem | null> => {
  await delay(100);
  return news.find(item => item.slug === slug) || null;
};

export const fetchStoryChapters = async (): Promise<StoryChapter[]> => {
  await delay(100);
  return storyChapters;
};