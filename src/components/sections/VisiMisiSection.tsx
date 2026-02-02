'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function VisiMisiSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const visiRef = useRef<HTMLDivElement>(null);
    const misiRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const wrap = sectionRef.current;
        const title = titleRef.current;
        const visi = visiRef.current;
        const misi = misiRef.current;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: wrap,
                start: "top top",
                end: "+=3000", // Scroll distance lebih panjang untuk smooth animation
                scrub: 1, // Smooth scrubbing
                pin: true,
                anticipatePin: 1
            },
        });

        // 1. Title fade out ke atas
        tl.to(title, {
            yPercent: -100,
            opacity: 0,
            ease: "power2.inOut",
            duration: 1
        });

        // 2. Visi masuk dari KIRI (xPercent: -100 -> 0)
        tl.from(visi, {
            xPercent: -100,
            opacity: 0,
            ease: "power2.out",
            duration: 1
        }, "<0.5"); // Mulai sedikit sebelum title selesai

        // 3. Misi masuk dari KANAN (xPercent: 100 -> 0)
        tl.from(misi, {
            xPercent: 100,
            opacity: 0,
            ease: "power2.out",
            duration: 1
        }, "<"); // Bersamaan dengan visi

    }, { scope: sectionRef });

    return (
        <section
            id="visi-misi"
            ref={sectionRef}
            className="stack-section bg-orange relative min-h-screen flex items-center"
        >
            <div className="w-full h-full relative">
                {/* Title */}
                <div 
                    className="w-full text-center absolute inset-0 flex flex-col justify-center z-10" 
                    ref={titleRef}
                >
                    <h1 className="h1 text-black mb-4">
                        Visi & Misi
                    </h1>
                    <h2 className="h2 text-black mx-auto max-w-3xl px-6">
                        Komitmen kami untuk menghadirkan cireng terbaik
                    </h2>
                </div>

                {/* Grid Visi Misi */}
                <div className="grid grid-cols-1 md:grid-cols-2 h-full min-h-screen">
                    {/* Visi - dari KIRI */}
                    <div
                        ref={visiRef}
                        className="w-full h-full flex flex-col justify-center items-center p-8 md:p-12 bg-chili"
                    >
                        <h3 className="h2 text-black mb-6">Visi Kami</h3>
                        <p className="text-black p leading-relaxed text-lg max-w-lg">
                            Menjadi brand cireng nomor 1 di Indonesia yang menggabungkan cita rasa
                            tradisional dengan inovasi modern, menciptakan pengalaman kuliner yang
                            tak terlupakan untuk setiap generasi.
                        </p>
                    </div>

                    {/* Misi - dari KANAN */}
                    <div
                        ref={misiRef}
                        className="w-full h-full flex flex-col justify-center items-center p-8 md:p-12 bg-[rgb(var(--gold))]"
                    >
                        <h3 className="h2 text-black mb-6">Misi Kami</h3>
                        <p className="text-black p leading-relaxed text-lg max-w-lg">
                            Menghadirkan cireng berkualitas premium dengan harga terjangkau,
                            berinovasi terus-menerus dalam rasa dan presentasi, serta membangun
                            komunitas pecinta cireng yang solid di seluruh Indonesia.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}