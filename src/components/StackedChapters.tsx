"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const NAV_OFFSET = 92; // aman untuk navbar fixed + margin

export default function StackedChapters({ children }: { children: React.ReactNode }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const g = globalThis as unknown as { __ceburST?: boolean };
    if (!g.__ceburST) {
      gsap.registerPlugin(ScrollTrigger);
      g.__ceburST = true;
    }

    if (!wrapRef.current) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".stack-section");
      if (!sections.length) return;

      // Reset
      ScrollTrigger.getAll().forEach((t) => {
        // biarkan trigger lain (mis hero) tetap jalan
        // kita hanya bikin trigger baru di sini, cleanup via ctx.revert()
      });

      const mm = gsap.matchMedia();

      // --- Reduced motion: no pin, no 3D ---
      if (prefersReduced) {
        sections.forEach((sec) => {
          const card = sec.querySelector<HTMLElement>(".stack-card");
          if (!card) return;
          gsap.fromTo(
            card,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sec,
                start: "top 80%",
              },
            }
          );
        });
        return;
      }

      // --- Desktop/tablet: pin + overlap + page-turn feel ---
      mm.add("(min-width: 768px)", () => {
        sections.forEach((sec, i) => {
          const card = sec.querySelector<HTMLElement>(".stack-card");
          if (!card) return;

          // Pin card, tapi jangan pakai spacing supaya section berikutnya bisa “menimpa”
          ScrollTrigger.create({
            trigger: sec,
            start: `top top+=${NAV_OFFSET}`,
            end: `bottom top+=${NAV_OFFSET}`,
            pin: card,
            pinSpacing: false,
            invalidateOnRefresh: true,
          });

          // Fade-in awal tiap card
          gsap.fromTo(
            card,
            { opacity: 0, y: 18, rotateX: 4 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sec,
                start: "top 80%",
              },
            }
          );

          // Transisi "page turn" saat section berikutnya masuk
          const nextSec = sections[i + 1];
          if (nextSec) {
            const nextCard = nextSec.querySelector<HTMLElement>(".stack-card");
            if (!nextCard) return;

            // Next page datang dari bawah + sedikit tilt (seperti lembaran)
            gsap.fromTo(
              nextCard,
              { yPercent: 18, rotateX: 10, opacity: 0.92 },
              {
                yPercent: 0,
                rotateX: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: nextSec,
                  start: `top bottom-=15%`,
                  end: `top top+=${NAV_OFFSET}`,
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );

            // Current page “mundur” sedikit saat next page naik (depth)
            gsap.to(card, {
              scale: 0.965,
              rotateX: -6,
              opacity: 0.92,
              ease: "none",
              scrollTrigger: {
                trigger: nextSec,
                start: `top bottom-=15%`,
                end: `top top+=${NAV_OFFSET}`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
          }
        });

        ScrollTrigger.refresh();
        return () => mm.revert();
      });

      // --- Mobile: lebih simple (no pin), tetap ada reveal ---
      mm.add("(max-width: 767px)", () => {
        sections.forEach((sec) => {
          const card = sec.querySelector<HTMLElement>(".stack-card");
          if (!card) return;

          gsap.fromTo(
            card,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sec,
                start: "top 85%",
              },
            }
          );
        });

        ScrollTrigger.refresh();
        return () => mm.revert();
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="stack-wrap">
      {children}
    </div>
  );
}
