import PartnerForm from '@/components/PartnerForm';
import Link from 'next/link';

export default function MitraPage() {
const benefits = [
{
icon: '🚀',
title: 'Brand Awareness Tinggi',
description: 'CEBUR sudah dikenal luas di kalangan Gen Z Bandung sebagai brand cireng premium',
},
{
icon: '💰',
title: 'Margin Menguntungkan',
description: 'Sistem bagi hasil yang fair dengan ROI yang cepat untuk mitra',
},
{
icon: '🎯',
title: 'Training Lengkap',
description: 'Pelatihan komprehensif mulai dari operasional hingga marketing',
},
{
icon: '📱',
title: 'Marketing Support',
description: 'Dukungan penuh dari tim marketing pusat untuk promosi outlet Anda',
},
{
icon: '🍽️',
title: 'Menu Terbukti Laris',
description: 'Resep dan menu yang sudah terbukti disukai konsumen',
},
{
icon: '🤝',
title: 'Komunitas Solid',
description: 'Bergabung dengan komunitas mitra CEBUR yang saling support',
},
];

const faqs = [
{
question: 'Berapa investasi yang dibutuhkan?',
answer: 'Investasi awal mulai dari Rp 25 juta sudah termasuk peralatan, bahan baku awal, dan training.',
},
{
question: 'Apakah ada royalty fee?',
answer: 'Kami menerapkan sistem royalty fee 5% dari omzet bulanan untuk sustainability program.',
},
{
question: 'Berapa lama BEP bisa dicapai?',
answer: 'Rata-rata mitra kami mencapai Break Even Point dalam 6-8 bulan operasional.',
},
{
question: 'Apakah lokasi harus di Bandung?',
answer: 'Saat ini kami fokus ekspansi di Bandung dan sekitarnya, tapi terbuka untuk kota lain.',
},
{
question: 'Bagaimana sistem supply bahan baku?',
answer: 'Kami menyediakan sistem supply chain terpusat untuk menjaga kualitas dan konsistensi.',
},
];

return (
<main className="min-h-screen bg-gradient-to-b from-white to-brand-light">
    {/* Hero */}
    <section className="bg-gradient-to-br from-brand-primary to-brand-secondary text-white py-32">
        <div className="container-custom text-center">
            <h1 className="heading-lg mb-6">
                Program Kemitraan CEBUR
            </h1>
            <p className="text-xl lg:text-2xl max-w-3xl mx-auto font-light">
                Raih kesuksesan bersama brand cireng terdepan di Indonesia.
                Investasi cerdas dengan return menggiurkan.
            </p>
        </div>
    </section>

    {/* Benefits */}
    <section className="section-padding">
        <div className="container-custom">
            <h2 className="heading-md text-brand-primary text-center mb-16">
                Keuntungan Menjadi Mitra
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {benefits.map((benefit, index) => (
                <div key={index}
                    className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="text-5xl mb-4">{benefit.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {benefit.title}
                    </h3>
                    <p className="text-gray-600">
                        {benefit.description}
                    </p>
                </div>
                ))}
            </div>
        </div>
    </section>

    {/* Form */}
    <section className="section-padding bg-white">
        <div className="container-custom">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="heading-md text-brand-primary mb-4">
                        Daftar Sekarang
                    </h2>
                    <p className="text-xl text-gray-600">
                        Isi formulir di bawah dan tim kami akan menghubungi Anda
                    </p>
                </div>

                <PartnerForm />
            </div>
        </div>
    </section>

    {/* FAQ */}
    <section className="section-padding bg-brand-light">
        <div className="container-custom">
            <h2 className="heading-md text-brand-primary text-center mb-16">
                Pertanyaan Umum
            </h2>

            <div className="max-w-3xl mx-auto space-y-6">
                {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {faq.question}
                    </h3>
                    <p className="text-gray-600">
                        {faq.answer}
                    </p>
                </div>
                ))}
            </div>

            <div className="text-center mt-12">
                <p className="text-gray-600 mb-4">
                    Masih ada pertanyaan? Hubungi kami
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
                        className="btn-primary inline-block">
                        WhatsApp Kami
                    </a>
                    <a href="mailto:mitra@cebur.id" className="btn-secondary inline-block">
                        Email Kami
                    </a>
                </div>
            </div>
        </div>
    </section>

    {/* CTA */}
    <section className="py-20 bg-gradient-to-r from-brand-primary to-brand-secondary text-white">
        <div className="container-custom text-center">
            <h2 className="heading-md mb-6">
                Siap Memulai Bisnis Bersama CEBUR?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
                Jangan lewatkan kesempatan emas ini. Slot mitra terbatas!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#"
                    className="bg-white text-brand-primary px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors">
                    Download Proposal
                </a>
                <Link href="/"
                    className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-brand-primary transition-colors">
                Kembali ke Homepage
                </Link>
            </div>
        </div>
    </section>
</main>
);
}
