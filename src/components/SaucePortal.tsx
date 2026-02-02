"use client";

import { useMemo, useState } from "react";
import type { Sauce } from "@/lib/types";

interface SaucePortalProps {
  sauce: Sauce;
  isSelected: boolean;
  onSelect: () => void;
}

function hexToRgba(hex: string, alpha: number) {
  // supports #rgb / #rrggbb
  const h = hex.replace("#", "").trim();
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function SaucePortal({ sauce, isSelected, onSelect }: SaucePortalProps) {
  const [isHovered, setIsHovered] = useState(false);

  const accent = sauce.color || "#fb9e3a";

  const accentSoft = useMemo(() => hexToRgba(accent, 0.16), [accent]);
  const accentGlow = useMemo(() => hexToRgba(accent, 0.22), [accent]);
  const accentBorder = useMemo(() => hexToRgba(accent, isSelected ? 0.55 : 0.28), [accent, isSelected]);

  const active = isSelected || isHovered;

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-pressed={isSelected}
      className={[
        "sauce-portal group relative w-full text-left",
        "rounded-3xl border bg-white/70 backdrop-blur",
        "transition-transform duration-300 will-change-transform",
        "focus:outline-none focus-visible:ring-4 focus-visible:ring-black/10",
        active ? "scale-[1.02]" : "scale-100",
      ].join(" ")}
      style={{
        borderColor: accentBorder,
        boxShadow: active
          ? `0 24px 70px rgba(0,0,0,0.18), 0 0 0 1px ${accentBorder}, 0 20px 80px ${accentGlow}`
          : "0 18px 50px rgba(0,0,0,0.10)",
      }}
    >
      {/* Accent wash / glow */}
      <div
        className="pointer-events-none absolute -inset-10 opacity-0 blur-3xl transition-opacity duration-300"
        style={{
          background: `radial-gradient(40% 40% at 30% 30%, ${accentGlow}, transparent 60%)`,
          opacity: active ? 1 : 0,
        }}
      />

      {/* Inner */}
      <div className="relative p-6 sm:p-8">
        {/* Top row: icon badge + tag */}
        <div className="flex items-start justify-between gap-4">
          <div
            className="grid h-16 w-16 place-items-center rounded-2xl border"
            style={{
              borderColor: hexToRgba(accent, 0.25),
              background: `linear-gradient(180deg, ${accentSoft}, rgba(255,255,255,0.65))`,
            }}
          >
            <div
              className={[
                "text-4xl leading-none transition-transform duration-300",
                active ? "rotate-[4deg] scale-[1.08]" : "scale-100",
              ].join(" ")}
            >
              {sauce.icon}
            </div>
          </div>

          <div
            className="rounded-full border px-3 py-1 text-[11px] font-semibold"
            style={{
              borderColor: hexToRgba(accent, 0.25),
              backgroundColor: hexToRgba(accent, 0.10),
              color: "rgba(0,0,0,0.65)",
            }}
          >
            {isSelected ? "Selected" : "Tap to reveal"}
          </div>
        </div>

        {/* Title */}
        <h3 className="mt-5 text-2xl font-black tracking-tight text-black">
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(90deg, ${accent}, rgba(0,0,0,0.85))`,
            }}
          >
            {sauce.name}
          </span>
        </h3>

        {/* Description */}
        <p className="mt-2 text-sm leading-relaxed text-black/70">
          {sauce.description}
        </p>

        {/* Expand area (smooth without max-height jank) */}
        <div
          className={[
            "mt-4 grid transition-[grid-template-rows,opacity] duration-300",
            isSelected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          ].join(" ")}
        >
          <div className="overflow-hidden">
            <div className="rounded-2xl border border-black/10 bg-white/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-black/45">
                Personality
              </p>
              <p className="mt-2 text-sm italic text-black/75">
                “{sauce.personality}”
              </p>

              {/* micro action */}
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-black/55">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: accent }}
                />
                Cocok buat yang suka karakter rasa ini
              </div>
            </div>
          </div>
        </div>

        {/* Bottom hint */}
        {!isSelected && (
          <div className="mt-4 text-center text-xs text-black/45">
            {isHovered ? "Klik untuk detail" : "Hover untuk interaksi"}
          </div>
        )}
      </div>
    </button>
  );
}
