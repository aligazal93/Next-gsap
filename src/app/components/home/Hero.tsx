"use client";

import Image from "next/image";
import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
    const container = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                defaults: {
                    ease: "power3.out",
                },
            });

            tl.from(".hero-badge", {
                y: 20,
                opacity: 0,
                duration: 0.7,
            })
                .from(
                    ".hero-title",
                    {
                        y: 80,
                        opacity: 0,
                        duration: 1,
                    },
                    "-=0.4"
                )
                .from(
                    ".hero-description",
                    {
                        y: 30,
                        opacity: 0,
                        duration: 0.8,
                    },
                    "-=0.5"
                )
                .from(
                    ".hero-actions",
                    {
                        y: 30,
                        opacity: 0,
                        duration: 0.8,
                    },
                    "-=0.5"
                )
                .from(
                    ".hero-object",
                    {
                        x: 150,
                        rotateY: -30,
                        rotateZ: 10,
                        scale: 0.7,
                        opacity: 0,
                        duration: 1.4,
                    },
                    "-=1"
                );
        },
        {
            scope: container,
        }
    );

    return (
        <section
            ref={container}
            className="relative min-h-screen overflow-hidden bg-[#050505]"
        >
            <div className="absolute inset-0">
                <Image
                    src="/hero.png"
                    alt=""
                    fill
                    priority
                    className="object-cover opacity-70"
                />
            </div>

            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

            <div className="relative mx-auto flex min-h-screen max-w-[1400px] items-center px-6 lg:px-10">

                <div className="relative z-20 max-w-[650px]">

                    <span className="hero-badge mb-5 block text-sm font-semibold uppercase tracking-[0.3em] text-[#7657ff]">
                        We Are Next
                    </span>

                    <h1 className="hero-title text-5xl font-bold leading-[1.05] md:text-7xl lg:text-[82px]">
                        We Create Ideas
                        <br />
                        That{" "}
                        <span className="text-[#7657ff]">
                            Move
                        </span>{" "}
                        People
                    </h1>

                    <p className="hero-description mt-7 max-w-[520px] text-lg leading-8 text-white/60">
                        Next is a full-service advertising agency crafting
                        creative campaigns, digital experiences and visual
                        stories that drive real results.
                    </p>

                    <div className="hero-actions mt-10 flex items-center gap-5">

                        <button className="rounded-full bg-[#6c4cff] px-8 py-4 font-semibold transition hover:scale-105">
                            Explore Our Work
                        </button>

                        <button className="rounded-full border border-white/10 px-8 py-4">
                            Watch Showreel
                        </button>

                    </div>
                </div>

                <div className="pointer-events-none absolute right-[5%] top-1/2 hidden w-[48%] -translate-y-1/2 lg:block">

                    <Image
                        src="/1.png"
                        alt=""
                        width={850}
                        height={850}
                        className="hero-object h-auto w-full object-contain"
                    />

                </div>

            </div>
        </section>
    );
}