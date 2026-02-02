import Link from 'next/link';
import { NewsItem } from '@/lib/types';

interface NewsCardProps {
  news: NewsItem;
}

const NewsCard = ({ news }: NewsCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Link href={`/berita/${news.slug}`}>
      <div className="news-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
        {/* Image placeholder */}
        <div className="h-48 bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
          <span className="text-6xl">📰</span>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          {/* Category & Date */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">
              {news.category}
            </span>
            <span className="text-xs text-gray-500">
              {formatDate(news.date)}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
            {news.title}
          </h3>

          {/* Excerpt */}
          <p className="text-gray-600 text-sm line-clamp-3 flex-1">
            {news.excerpt}
          </p>

          {/* Read more */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <span className="text-brand-primary font-semibold text-sm hover:text-brand-secondary transition-colors">
              Baca Selengkapnya →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;