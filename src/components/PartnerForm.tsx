"use client";

import { useMemo, useState } from "react";

type Experience = "belum_ada" | "pernah_jualan" | "punya_outlet";
type Capital = "kecil" | "menengah" | "besar";

export default function PartnerForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const waNumber = useMemo(() => "6281234567890", []); // TODO: ganti nomor WA beneran
  const waLink = useMemo(() => {
    const text = encodeURIComponent(
      "Halo CEBUR, saya tertarik gabung mitra. Bisa info langkah selanjutnya?"
    );
    return `https://wa.me/${waNumber}?text=${text}`;
  }, [waNumber]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    // FRONTEND ONLY: simulasi submit (nanti ganti fetch ke Laravel)
    // await fetch("/api/partners/apply", { method: "POST", body: JSON.stringify(payload) })
    await new Promise((r) => setTimeout(r, 650));

    setIsSubmitting(false);
    showToast("Terkirim! Tim CEBUR akan follow up via WhatsApp.");
    (e.currentTarget as HTMLFormElement).reset();
  }

  return (
    <div className="relative w-full max-w-md">
      {/* Toast */}
      {toast && (
        <div className="pointer-events-none absolute -top-14 left-0 right-0">
          <div className="glass mx-auto w-fit rounded-full px-4 py-2 text-xs text-white/80">
            {toast}
          </div>
        </div>
      )}

      <form
        className="w-full rounded-2xl border border-white/10 bg-white/[0.02] p-5"
        onSubmit={onSubmit}
      >
        <label className="block text-sm text-white/70">
          Nama
          <input
            name="nama_lengkap"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-white/25"
            placeholder="Nama lengkap"
            required
          />
        </label>

        <label className="mt-4 block text-sm text-white/70">
          No. WhatsApp
          <input
            name="no_wa"
            inputMode="numeric"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-white/25"
            placeholder="08xxxxxxxxxx"
            required
          />
        </label>

        <label className="mt-4 block text-sm text-white/70">
          Kota
          <input
            name="kota"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-white/25"
            placeholder="Bandung"
            required
          />
        </label>

        <label className="mt-4 block text-sm text-white/70">
          Lokasi target
          <input
            name="lokasi_target"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-white/25"
            placeholder="Contoh: sekitar kampus / perumahan / pusat kuliner"
            required
          />
        </label>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block text-sm text-white/70">
            Pengalaman
            <select
              name="pengalaman"
              defaultValue={"belum_ada" satisfies Experience}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-white/25"
            >
              <option value="belum_ada">Belum ada</option>
              <option value="pernah_jualan">Pernah jualan</option>
              <option value="punya_outlet">Punya outlet</option>
            </select>
          </label>

          <label className="block text-sm text-white/70">
            Modal range
            <select
              name="modal_range"
              defaultValue={"menengah" satisfies Capital}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-white/25"
            >
              <option value="kecil">Kecil</option>
              <option value="menengah">Menengah</option>
              <option value="besar">Besar</option>
            </select>
          </label>
        </div>

        <label className="mt-4 block text-sm text-white/70">
          Catatan (opsional)
          <textarea
            name="catatan"
            rows={3}
            className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-white/25"
            placeholder="Contoh: target buka kapan, jam jualan, dsb."
          />
        </label>

        <button className="btn-primary mt-6 w-full" disabled={isSubmitting}>
          {isSubmitting ? "Mengirim..." : "Kirim Minat"}
        </button>

        <button
          type="button"
          className="btn-ghost mt-3 w-full"
          onClick={() => window.open(waLink, "_blank", "noopener,noreferrer")}
        >
          Chat WhatsApp
        </button>

        <p className="mt-3 text-xs text-white/50">
          *Frontend-only. Nanti ganti submit ke Laravel:{" "}
          <code className="text-white/70">POST /api/partners/apply</code>.
        </p>
      </form>
    </div>
  );
}
