import { news } from '@/data/news';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return news.map((item) => ({
    slug: item.slug,
  }));
}

export default function BeritaDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const article = news.find((item) => item.slug === params.slug);

  if (!article) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <main className="min-h-screen bg-white">
      <article className="container-custom py-32">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-sm font-semibold text-brand-primary bg-brand-primary/10 px-4 py-2 rounded-full">
                {article.category}
              </span>
              <span className="text-sm text-gray-500">
                {formatDate(article.date)}
              </span>
            </div>

            <h1 className="heading-lg text-gray-900 mb-6">
              {article.title}
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          {/* Featured Image */}
          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
            <div className="h-96 bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
              <span className="text-9xl">📰</span>
            </div>
          </div>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Navigation */}
          <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row gap-4 justify-between">
            <Link
              href="/berita"
              className="btn-secondary text-center"
            >
              ← Lihat Semua Berita
            </Link>
            <Link
              href="/#berita"
              className="btn-primary text-center"
            >
              Kembali ke Homepage
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}