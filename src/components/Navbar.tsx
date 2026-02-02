"use client";

import { useEffect, useMemo, useState } from "react";

type NavItem = { id: string; label: string };

export default function Navbar() {
  const items: NavItem[] = useMemo(
    () => [
      { id: "top", label: "Home" },
      { id: "visi", label: "Visi & Misi" },
      { id: "produk", label: "Produk" },
      { id: "lokasi", label: "Lokasi" },
      { id: "berita", label: "Berita" },
      { id: "mitra", label: "Gabung Mitra" },
    ],
    []
  );

  const [active, setActive] = useState<string>("top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = items.map((i) => i.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        // pick the most visible entry
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (visible?.target?.id) setActive(visible.target.id);
      },
      {
        root: null,
        // adjust for sticky navbar
        rootMargin: "-30% 0px -60% 0px",
        threshold: [0.1, 0.2, 0.35, 0.5, 0.7],
      }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={[
            "mt-3 flex items-center justify-between rounded-2xl px-3 py-2 transition",
          ].join(" ")}
        >
          <button
            onClick={() => scrollToId("top")}
            className="group flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-black tracking-tight text-black"
            aria-label="Kembali ke atas"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-black/80 group-hover:scale-110 transition" />
            CEBUR
            <span className="text-black/50">/</span>
            <span className="text-black/70">Story</span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {items.slice(1, 5).map((it) => {
              const isActive = active === it.id;
              return (
                <button
                  key={it.id}
                  onClick={() => scrollToId(it.id)}
                  className={[
                    "rounded-full px-3 py-2 text-xs font-semibold transition",
                    isActive
                      ? "bg-black text-white"
                      : "text-black/70 hover:bg-black/[0.06] hover:text-black",
                  ].join(" ")}
                >
                  {it.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToId("mitra")}
              className="btn-primary"
            >
              Gabung Mitra
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
