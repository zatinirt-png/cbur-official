'use client';

import { useLayoutEffect, useRef } from 'react';
import { gsap, getReducedMotion } from '@/lib/gsapUtils';
import NewsCard from '@/components/NewsCard';
import { news } from '@/data/news';

const NewsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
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

        const cards = cardsRef.current?.querySelectorAll('.news-card');
        if (cards) {
          gsap.from(cards, {
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
            },
            y: 100,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out',
          });
        }
      } else {
        gsap.set([titleRef.current, '.news-card'], { opacity: 1 });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="berita"
      ref={sectionRef}
      className="section-padding bg-gradient-to-b from-white to-brand-light"
    >
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="heading-lg text-brand-primary mb-4">
            Berita Terkini
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Update terbaru dari dunia CEBUR
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {news.slice(0, 6).map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="/berita" className="btn-secondary inline-block">
            Lihat Semua Berita
          </a>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;