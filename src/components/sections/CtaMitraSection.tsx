'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, getReducedMotion } from '@/lib/gsapUtils';
import PartnerForm from '@/components/PartnerForm';

const CtaMitraSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reducedMotion = getReducedMotion();

      if (!reducedMotion) {
        // Pin section on desktop
        const mm = gsap.matchMedia();

        mm.add('(min-width: 1024px)', () => {
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=100%',
            pin: true,
            pinSpacing: true,
          });
        });

        // Cinematic reveal
        gsap.from(contentRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
          scale: 0.9,
          opacity: 0,
          duration: 1.5,
          ease: 'power3.out',
        });
      } else {
        gsap.set(contentRef.current, { opacity: 1, scale: 1 });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="mitra"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-primary via-brand-secondary to-orange-700 grain-bg" />
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 container-custom py-20">
        <div className="max-w-4xl mx-auto">
          {/* Heading */}
          <div className="text-center text-white mb-12">
            <h2 className="heading-lg mb-6">
              Bergabunglah Bersama Kami
            </h2>
            <p className="text-xl lg:text-2xl font-light max-w-2xl mx-auto">
              Jadilah bagian dari revolusi cireng Indonesia. Raih kesuksesan bersama CEBUR.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: '🚀', title: 'Brand Kuat', desc: 'Dikenal Gen Z' },
              { icon: '💰', title: 'Margin Besar', desc: 'ROI Cepat' },
              { icon: '🎯', title: 'Support Penuh', desc: 'Training & Marketing' },
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center text-white"
              >
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm opacity-90">{benefit.desc}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <PartnerForm />

          {/* Alternative CTA */}
          <div className="text-center mt-8">
            <a
              href="/mitra"
              className="text-white hover:text-brand-light transition-colors text-sm underline"
            >
              Pelajari lebih lanjut tentang program mitra →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaMitraSection;