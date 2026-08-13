"use client";

import Image from "next/image";
import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projects = [
    {
        id: 1,
        number: "01",
        title: "Veloré",
        category: "Branding / Campaign",
        image: "/1.png",
    },
    {
        id: 2,
        number: "02",
        title: "Brewland",
        category: "Branding / Packaging",
        image: "/2.png",
    },
    {
        id: 3,
        number: "03",
        title: "Stride",
        category: "Social Media / Campaign",
        image: "/3.png",
    },
    {
        id: 4,
        number: "04",
        title: "Finova",
        category: "UI/UX / Digital Campaign",
        image: "/4.png",
    },
];

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;
            const viewport = viewportRef.current;
            const track = trackRef.current;

            if (!section || !viewport || !track) return;

            const mm = gsap.matchMedia();

            mm.add("(min-width: 1024px)", () => {
                const getScrollAmount = () => {
                    return Math.max(
                        0,
                        track.scrollWidth - viewport.clientWidth
                    );
                };

                const horizontalTween = gsap.to(track, {
                    x: () => -getScrollAmount(),
                    ease: "none",
                    scrollTrigger: {
                        trigger: section,

                        start: "top top",

                        end: () =>
                            `+=${getScrollAmount() + window.innerHeight}`,

                        pin: true,

                        pinSpacing: true,

                        scrub: 1,

                        anticipatePin: 1,

                        invalidateOnRefresh: true,
                    },
                });


                const images =
                    gsap.utils.toArray<HTMLElement>(
                        ".project-image"
                    );

                images.forEach((image) => {
                    gsap.fromTo(
                        image,
                        {
                            scale: 1.12,
                        },
                        {
                            scale: 1,

                            ease: "none",

                            scrollTrigger: {
                                trigger: section,
                                start: "top top",
                                end: () =>
                                    `+=${getScrollAmount()}`,

                                scrub: 1,
                            },
                        }
                    );
                });



                gsap.fromTo(
                    ".projects-heading",
                    {
                        opacity: 0,
                        y: 30,
                    },
                    {
                        opacity: 1,
                        y: 0,

                        duration: 0.8,

                        scrollTrigger: {
                            trigger: section,

                            start: "top 80%",
                            end: "top 40%",

                            scrub: 1,
                        },
                    }
                );

                ScrollTrigger.refresh();

                return () => {
                    horizontalTween.kill();
                };
            });


            mm.add("(max-width: 1023px)", () => {
                const cards =
                    gsap.utils.toArray<HTMLElement>(
                        ".project-card"
                    );

                cards.forEach((card) => {
                    gsap.fromTo(
                        card,
                        {
                            opacity: 0,
                            y: 70,
                        },
                        {
                            opacity: 1,
                            y: 0,

                            scrollTrigger: {
                                trigger: card,

                                start: "top 90%",
                                end: "top 65%",

                                scrub: 1,
                            },
                        }
                    );
                });
            });

            return () => {
                mm.revert();
            };
        },
        {
            scope: sectionRef,
        }
    );

    return (
        <section
            ref={sectionRef}
            className="relative bg-[#050505] text-white lg:h-screen lg:overflow-hidden"
        >
            <div className="flex h-full flex-col">

                {/* =========================
                    HEADING
                ========================= */}

                <div className="projects-heading mx-auto w-full max-w-[1400px] shrink-0 px-6 pb-8 pt-20 lg:px-10 lg:pb-6 lg:pt-10">

                    <div className="flex items-end justify-between gap-10">

                        <div>

                            <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.3em] text-[#7557ff]">
                                Our Work
                            </span>

                            <h2 className="text-4xl font-bold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
                                Featured
                                <br />
                                Projects
                            </h2>

                        </div>

                        <p className="hidden max-w-[420px] text-base leading-7 text-white/50 lg:block">
                            A selection of creative projects,
                            campaigns and digital experiences
                            created to make brands stand out.
                        </p>

                    </div>

                </div>


                {/* =========================
                    VIEWPORT
                ========================= */}

                <div
                    ref={viewportRef}
                    className="relative min-h-0 flex-1 lg:overflow-hidden"
                >

                    {/* =========================
                        TRACK
                    ========================= */}

                    <div
                        ref={trackRef}
                        className="flex w-full flex-col gap-8 px-6 pb-24 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-8 lg:px-10 lg:pb-8"
                    >

                        {projects.map((project) => (

                            <article
                                key={project.id}
                                className="project-card group relative h-[420px] w-full shrink-0 overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c0f] sm:h-[500px] lg:h-[500px] lg:w-[75vw] lg:max-w-[850px]"
                            >

                                <div className="relative h-full w-full overflow-hidden p-6">

                                    {/* IMAGE */}

                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        sizes="(max-width: 1023px) 100vw, 850px"
                                        className="project-image object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                                    />


                                    {/* DARK OVERLAY */}

                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />


                                    {/* TOP GRADIENT */}

                                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent" />


                                    {/* PROJECT NUMBER */}

                                    <div className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-black/30 text-sm font-medium backdrop-blur-xl">
                                        {project.number}
                                    </div>


                                    {/* PROJECT CONTENT */}

                                    <div className="absolute bottom-0 left-0 flex w-full items-end justify-between gap-5 p-6 sm:p-8">

                                        <div>

                                            <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/50 sm:text-sm">
                                                {project.category}
                                            </span>

                                            <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                                                {project.title}
                                            </h3>

                                        </div>


                                        {/* ARROW */}

                                        <button
                                            type="button"
                                            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-2xl backdrop-blur-md transition-all duration-300 hover:rotate-[-45deg] hover:bg-white hover:text-black"
                                        >
                                            ↗
                                        </button>

                                    </div>

                                </div>

                            </article>

                        ))}


                        {/* =========================
                            LAST CARD
                        ========================= */}

                        <div className="hidden h-[500px] w-[500px] shrink-0 items-center justify-center lg:flex">

                            <div className="text-center">

                                <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#7557ff]">
                                    More Projects
                                </p>

                                <h3 className="mb-8 text-5xl font-semibold leading-[1.05]">
                                    Explore
                                    <br />
                                    Our Work
                                </h3>

                                <button
                                    type="button"
                                    className="rounded-full border border-white/15 px-8 py-4 text-sm font-medium transition-all duration-300 hover:bg-white hover:text-black"
                                >
                                    View All Projects →
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}