import { products } from '@/data/product';
import { sauces } from '@/data/sauces';
import Link from 'next/link';

export default function ProdukPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-light to-white">
      <div className="container-custom py-32">
        <div className="text-center mb-16">
          <h1 className="heading-lg text-brand-primary mb-4">
            Katalog Produk
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Jelajahi semua varian cireng dan sambal kami
          </p>
        </div>

        {/* Products */}
        <section className="mb-20">
          <h2 className="heading-md text-brand-primary mb-8">Cireng Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-6xl">🥟</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-brand-primary">
                    Rp {product.price.toLocaleString('id-ID')}
                  </span>
                  <span className="text-xs bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sauces */}
        <section>
          <h2 className="heading-md text-brand-secondary mb-8">Pilihan Sambal</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sauces.map((sauce) => (
              <div
                key={sauce.id}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                style={{ borderTop: `4px solid ${sauce.color}` }}
              >
                <div className="text-6xl mb-4 text-center">{sauce.icon}</div>
                <h3
                  className="text-xl font-bold mb-2 text-center"
                  style={{ color: sauce.color }}
                >
                  {sauce.name}
                </h3>
                <p className="text-gray-600 text-sm text-center mb-4">
                  {sauce.description}
                </p>
                <p className="text-xs text-gray-500 italic text-center">
                  "{sauce.personality}"
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="text-center mt-16">
          <Link href="/#produk" className="btn-secondary inline-block">
            ← Kembali ke Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}