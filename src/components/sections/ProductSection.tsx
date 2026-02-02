"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SaucePortal from "@/components/SaucePortal";
import { sauces } from "@/data/sauces";

const NAV_OFFSET = 92;

export default function ProductSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedSauceId, setSelectedSauceId] = useState<string | null>(null);

  useGSAP(
    () => {
      // register plugin sekali (HMR safe)
      const g = globalThis as unknown as { __ceburST?: boolean };
      if (!g.__ceburST) {
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });
        g.__ceburST = true;
      }

      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const panels = gsap.utils.toArray<HTMLElement>(".sauce-panel", track);
      if (panels.length <= 1) return;

      const prefersReduced =
        window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
      if (prefersReduced) return;

      const mm = gsap.matchMedia();

      // Desktop/large: horizontal pinned + snap
      mm.add("(min-width: 1024px)", () => {
        // reset posisi biar aman saat refresh
        gsap.set(panels, { xPercent: 0 });

        const tween = gsap.to(panels, {
          xPercent: -100 * (panels.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: `top top+=${NAV_OFFSET}`,
            // scroll distance: 1 layar per panel
            end: () => `+=${window.innerWidth * (panels.length - 1)}`,
            pin: true,
            scrub: 0.9, // smoothing
            anticipatePin: 1,
            invalidateOnRefresh: true,

            // ✅ SNAP per panel
            snap: {
              snapTo: 1 / (panels.length - 1),
              duration: { min: 0.12, max: 0.35 },
              delay: 0.02,
              ease: "power1.inOut",
            },
          },
        });

        ScrollTrigger.refresh();
        return () => {
          tween.kill();
        };
      });

      // Mobile/tablet kecil: jangan pin (lebih ringan)
      mm.add("(max-width: 1023px)", () => {
        gsap.set(panels, { xPercent: 0 });
        return () => {};
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="produk"
      ref={sectionRef}
      className="stack-section relative py-12 sm:py-16"
      style={{
        background:
          "linear-gradient(180deg, rgba(var(--butter),0.55) 0%, rgba(255,255,255,1) 70%)",
      }}
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="mb-10 text-center">
          <h1 className="h1 text-black mb-3">Portal Rasa</h1>
          <p className="text-black/70 max-w-2xl mx-auto">
            Scroll untuk memilih saus favoritmu — tiap saus adalah satu chapter.
          </p>
        </div>

        {/* Viewport */}
        <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white/60 backdrop-blur">
          {/* Track (flex) */}
          <div ref={trackRef} className="flex">
            {sauces.map((sauce) => (
              <div
                key={sauce.id}
                className="sauce-panel min-w-full p-6 sm:p-10"
              >
                <SaucePortal
                  sauce={sauce}
                  isSelected={selectedSauceId === sauce.id}
                  onSelect={() => setSelectedSauceId(sauce.id)}
                />
              </div>
            ))}
          </div>

          {/* Optional: hint */}
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2">
            <div className="rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs text-black/70">
              Desktop: scroll = swipe horizontal + snap
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
