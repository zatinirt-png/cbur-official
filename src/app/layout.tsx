import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "CEBUR — Cireng Banjur",
  description:
    "Website storytelling CEBUR (Cireng Banjur): visi & misi, katalog produk, lokasi, berita, dan gabung mitra.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        {/* Subtle background layers */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="bg-aurora" />
          <div className="bg-noise" />
          <div className="bg-vignette" />
        </div>

        <Navbar />

        {/* ✅ Full width main */}
        <main className="w-full">
          {children}
        </main>

        {/* ✅ Full width footer */}
        {/* <footer className="mt-24 w-full px-4 pb-10 sm:px-8 lg:px-12">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/70">
                © {new Date().getFullYear()} CEBUR / CBUR — Cireng Banjur
              </p>
              <p className="text-sm text-white/50">
                Adjust the crunch. Banjur the sauce.
              </p>
            </div>
          </div>
        </footer> */}
      </body>
    </html>
  );
}
