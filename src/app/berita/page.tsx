import { news } from '@/data/news';
import NewsCard from '@/components/NewsCard';
import Link from 'next/link';

export default function BeritaPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-light to-white">
      <div className="container-custom py-32">
        <div className="text-center mb-16">
          <h1 className="heading-lg text-brand-primary mb-4">
            Berita & Update
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Informasi terkini dari CEBUR
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {news.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/#berita" className="btn-secondary inline-block">
            ← Kembali ke Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}