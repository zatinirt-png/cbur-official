import { Product } from '@/lib/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Cireng Original',
    description: 'Cireng klasik renyah di luar, kenyal di dalam',
    price: 10000,
    image: '/images/products/cireng-original.jpg',
    category: 'original',
  },
  {
    id: '2',
    name: 'Cireng Isi Abon',
    description: 'Cireng dengan isian abon sapi premium',
    price: 12000,
    image: '/images/products/cireng-abon.jpg',
    category: 'isi',
  },
  {
    id: '3',
    name: 'Cireng Isi Keju',
    description: 'Cireng dengan lelehan keju mozzarella',
    price: 13000,
    image: '/images/products/cireng-keju.jpg',
    category: 'isi',
  },
  {
    id: '4',
    name: 'Cireng Isi Kornet',
    description: 'Cireng dengan isian kornet sapi',
    price: 14000,
    image: '/images/products/cireng-kornet.jpg',
    category: 'isi',
  },
  {
    id: '5',
    name: 'Cireng Jumbo',
    description: 'Cireng ukuran jumbo untuk yang extra lapar',
    price: 15000,
    image: '/images/products/cireng-jumbo.jpg',
    category: 'special',
  },
  {
    id: '6',
    name: 'Paket Hemat',
    description: '10 cireng original + minuman',
    price: 25000,
    image: '/images/products/paket-hemat.jpg',
    category: 'paket',
  },
];