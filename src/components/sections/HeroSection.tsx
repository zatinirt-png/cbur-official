"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SplitText from "gsap/src/SplitText";

export default function HeroSection() {
    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: "#hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                    pin: true,
                },
            });

            tl.to(".title", {
                yPercent: 50,
                ease: "power4.out",
            });

            // Kedua cireng bergerak BERSAMAAN dengan posisi timeline yang sama
            tl.to(".left-cireng", {
                xPercent: -40,
                ease: "circ.out",
            }, "<") // "<" = mulai di posisi yang sama dengan animasi sebelumnya
            
            tl.to(".right-cireng", {
                xPercent: 40,
                ease: "circ.out",
            }, "<") // "<" = mulai di posisi yang sama dengan animasi sebelumnya
        },
    );

    return (
        <section
            id="hero"
            className="hero stack-section relative py-12 sm:py-16"
        >
            <div className="p-6 sm:p-10">
                <img src="/images/cireng.png" alt="Cireng" className="left-cireng" />
                <img src="/images/cireng.png" alt="Cireng" className="right-cireng" />

                {/* Content */}
                <div className="relative text-center title">
                    <h1 className="h1 text-black">CBUR</h1>
                    <div className="body">
                        <div className="relative tagline">
                            <h1 className="h1 mt-4 text-black">
                                Cireng yang{" "}
                                <span className="text-[rgb(var(--orange))]">dibanjur</span>.
                                <br />
                                Saus kental, rasa{" "}
                                <span className="text-[rgb(var(--orange))]">ngena</span>.
                            </h1>
                            <p className="h2 mt-4 text-black">
                                #BukanSekedarCireng
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}