import { locations } from '@/data/location';
import Link from 'next/link';

export default function LokasiPage() {
return (
<main className="min-h-screen bg-gradient-to-b from-white to-brand-light">
    <div className="container-custom py-32">
        <div className="text-center mb-16">
            <h1 className="heading-lg text-brand-primary mb-4">
                Lokasi Kami
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Kunjungi outlet CEBUR terdekat
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {locations.map((location, index) => (
            <div key={location.id}
                className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 bg-brand-primary rounded-xl flex items-center justify-center">
                        <span className="text-3xl">📍</span>
                    </div>
                    <span className="text-sm font-bold text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">
                        Outlet #{index + 1}
                    </span>
                </div>

                <h2 className="text-2xl font-bold text-brand-primary mb-4">
                    {location.name}
                </h2>

                <div className="space-y-4 mb-6">
                    <div className="flex items-start space-x-3">
                        <span className="text-xl mt-1">📍</span>
                        <p className="text-gray-700">{location.address}</p>
                    </div>

                    <div className="flex items-start space-x-3">
                        <span className="text-xl mt-1">⏰</span>
                        <p className="text-gray-700">{location.hours}</p>
                    </div>

                    <div className="flex items-start space-x-3">
                        <span className="text-xl mt-1">📞</span>
                        <p className="text-gray-700">{location.phone}</p>
                    </div>
                </div>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="block text-center bg-brand-primary text-white py-3 rounded-xl font-semibold hover:bg-brand-secondary transition-colors">
                    Buka di Maps
                </a>
            </div>
            ))}
        </div>

        <div className="text-center mt-16">
            <Link href="/#lokasi" className="btn-secondary inline-block">
            ← Kembali ke Homepage
            </Link>
        </div>
    </div>
</main>
);
}
