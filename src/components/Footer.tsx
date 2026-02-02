import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1">
            <div className="text-3xl font-bold mb-4">
              <span className="text-brand-primary">CE</span>
              <span className="text-brand-secondary">BUR</span>
            </div>
            <p className="text-gray-400 text-sm">
              Cireng Banjur - Dimana tradisi bertemu inovasi
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold mb-4">Menu</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/produk" className="hover:text-brand-primary transition-colors">Produk</Link></li>
              <li><Link href="/lokasi" className="hover:text-brand-primary transition-colors">Lokasi</Link></li>
              <li><Link href="/berita" className="hover:text-brand-primary transition-colors">Berita</Link></li>
              <li><Link href="/mitra" className="hover:text-brand-primary transition-colors">Mitra</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">Kontak</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: info@cebur.id</li>
              <li>WhatsApp: 0812-3456-7890</li>
              <li>Instagram: @cebur.official</li>
              <li>TikTok: @cebur.id</li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h3 className="font-bold mb-4">Jam Operasional</h3>
            <p className="text-sm text-gray-400">
              Senin - Minggu<br />
              10:00 - 22:00 WIB
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2026 CEBUR - Cireng Banjur. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;