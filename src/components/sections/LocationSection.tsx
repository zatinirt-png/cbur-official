'use client';

import { useRef } from 'react';
import { gsap, useGSAP, getReducedMotion } from '@/lib/gsapUtils';
import MapSvg from '@/components/MapSvg';
import { locations } from '@/data/location';

const LocationSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const reducedMotion = getReducedMotion();

    if (!reducedMotion) {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
      });

      const cards = cardsRef.current?.querySelectorAll('.location-card');
      if (cards) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 75%',
          },
          y: 80,
          opacity: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: 'power3.out',
        });
      }
    } else {
      gsap.set([titleRef.current, '.location-card'], { opacity: 1 });
    }
  }, { scope: sectionRef });

  return (
    <section
      id="lokasi"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="heading-lg text-brand-primary mb-4">
            Temukan Kami
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            3 lokasi strategis di Bandung siap melayani Anda
          </p>
        </div>

        {/* Map */}
        <div className="mb-16">
          <MapSvg locations={locations} />
        </div>

        {/* Location Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {locations.map((location) => (
            <div
              key={location.id}
              className="location-card bg-gradient-to-br from-brand-light to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 bg-brand-primary rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">📍</span>
              </div>
              <h3 className="text-xl font-bold text-brand-primary mb-3">
                {location.name}
              </h3>
              <p className="text-gray-700 mb-3 text-sm">
                {location.address}
              </p>
              <div className="space-y-2 text-sm text-gray-600">
                <p>⏰ {location.hours}</p>
                <p>📞 {location.phone}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="/lokasi" className="btn-secondary inline-block">
            Lihat Detail Lokasi
          </a>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;