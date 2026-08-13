"use client";

import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const testimonials = [
    {
        id: 1,
        number: "01",
        name: "Ahmed Hassan",
        position: "CEO, Veloré",
        shortName: "AH",
        quote:
            "Next transformed the way our brand communicates. The creative direction was bold, strategic and completely aligned with our vision.",
    },
    {
        id: 2,
        number: "02",
        name: "Sara Mohamed",
        position: "Marketing Director, Brewland",
        shortName: "SM",
        quote:
            "The team understood exactly what we needed and turned it into a campaign that felt modern, fresh and genuinely connected with our audience.",
    },
    {
        id: 3,
        number: "03",
        name: "Omar Khaled",
        position: "Founder, Stride",
        shortName: "OK",
        quote:
            "Working with Next felt different. Every detail was considered, from the strategy to the final visual execution.",
    },
    {
        id: 4,
        number: "04",
        name: "Mariam Ali",
        position: "Brand Manager, Finova",
        shortName: "MA",
        quote:
            "They didn't just create beautiful visuals. They helped us build a stronger brand experience that people actually remember.",
    },
];

export default function Testimonials() {
    const sectionRef = useRef<HTMLElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const section = sectionRef.current;
            const viewport = viewportRef.current;
            const track = trackRef.current;

            if (!section || !viewport || !track) return;

            const mm = gsap.matchMedia();

            /*
            ===========================
            DESKTOP
            ===========================
            */

            mm.add("(min-width: 1024px)", () => {
                const getScrollAmount = () => {
                    return Math.max(
                        0,
                        track.scrollWidth - viewport.clientWidth
                    );
                };

                gsap.set(progressRef.current, {
                    scaleX: 0,
                    transformOrigin: "left center",
                });

                /*
                 * Horizontal Scroll
                 */

                gsap.to(track, {
                    x: () => -getScrollAmount(),

                    ease: "none",

                    scrollTrigger: {
                        trigger: section,

                        start: "top top",
                        end: "bottom bottom",

                        scrub: 1,

                        invalidateOnRefresh: true,

                        onUpdate: (self) => {
                            gsap.set(progressRef.current, {
                                scaleX: self.progress,
                            });
                        },
                    },
                });

                /*
                 * حركة بسيطة للكروت نفسها
                 */

                const cards =
                    gsap.utils.toArray<HTMLElement>(
                        ".testimonial-card"
                    );

                cards.forEach((card) => {
                    gsap.fromTo(
                        card,
                        {
                            scale: 0.92,
                        },
                        {
                            scale: 1,

                            ease: "none",

                            scrollTrigger: {
                                trigger: card,

                                containerAnimation: undefined,

                                start: "left 90%",
                                end: "center center",

                                scrub: 1,
                            },
                        }
                    );
                });

                requestAnimationFrame(() => {
                    ScrollTrigger.refresh();
                });
            });

            /*
            ===========================
            MOBILE
            ===========================
            */

            mm.add("(max-width: 1023px)", () => {
                const cards =
                    gsap.utils.toArray<HTMLElement>(
                        ".testimonial-card"
                    );

                cards.forEach((card) => {
                    gsap.fromTo(
                        card,
                        {
                            x: 60,
                            opacity: 0,
                        },
                        {
                            x: 0,
                            opacity: 1,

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
            className="relative bg-[#070709] text-white lg:h-[400vh]"
        >
            {/* ===========================
                STICKY SCREEN
            =========================== */}

            <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden">

                <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7557ff]/10 blur-[160px] lg:block" />

                <div className="relative mx-auto flex min-h-screen max-w-[1600px] flex-col px-6 py-24 lg:h-screen lg:px-10 lg:py-10">

                    {/* ===========================
                        HEADER
                    =========================== */}

                    <div className="mx-auto flex w-full max-w-[1400px] shrink-0 items-end justify-between border-b border-white/10 pb-7">

                        <div>

                            <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.3em] text-[#7557ff]">
                                Testimonials
                            </span>

                            <h2 className="text-4xl font-semibold leading-[1] tracking-tight sm:text-5xl lg:text-6xl">
                                What Clients
                                <br />
                                Say About Us
                            </h2>

                        </div>

                        <p className="hidden max-w-[330px] text-right text-sm leading-6 text-white/40 lg:block">
                            Real partnerships.
                            <br />
                            Real experiences.
                            <br />
                            Real results.
                        </p>

                    </div>


                    {/* ===========================
                        VIEWPORT
                    =========================== */}

                    <div
                        ref={viewportRef}
                        className="relative mt-10 min-h-0 flex-1 lg:overflow-hidden"
                    >

                        {/* ===========================
                            TRACK
                        =========================== */}

                        <div
                            ref={trackRef}
                            className="flex flex-col gap-6 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-8 lg:px-[8vw]"
                        >

                            {testimonials.map((testimonial) => (

                                <article
                                    key={testimonial.id}
                                    className="testimonial-card group relative w-full shrink-0 overflow-hidden rounded-[30px] border border-white/10 bg-[#0e0e13] p-7 sm:p-10 lg:h-[430px] lg:w-[70vw] lg:max-w-[900px] lg:p-12"
                                >

                                    {/* NUMBER */}

                                    <div className="mb-8 flex items-start justify-between">

                                        <span className="text-sm tracking-[0.25em] text-white/30">
                                            {testimonial.number}
                                        </span>

                                        <span className="text-[70px] font-serif leading-[0.5] text-[#7557ff] lg:text-[90px]">
                                            “
                                        </span>

                                    </div>


                                    {/* QUOTE */}

                                    <blockquote className="max-w-[800px] text-2xl font-medium leading-[1.4] tracking-tight text-white/95 sm:text-3xl lg:text-[34px]">
                                        {testimonial.quote}
                                    </blockquote>


                                    {/* AUTHOR */}

                                    <div className="absolute bottom-10 left-7 right-7 flex items-center gap-4 border-t border-white/10 pt-7 sm:left-10 sm:right-10 lg:left-12 lg:right-12">

                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#7557ff] text-sm font-semibold">
                                            {testimonial.shortName}
                                        </div>

                                        <div>

                                            <h4 className="font-semibold">
                                                {testimonial.name}
                                            </h4>

                                            <p className="mt-1 text-sm text-white/40">
                                                {testimonial.position}
                                            </p>

                                        </div>

                                    </div>


                                    {/* DECORATION */}

                                    <div className="pointer-events-none absolute -bottom-32 -right-20 h-[300px] w-[300px] rounded-full bg-[#7557ff]/10 blur-[100px]" />

                                </article>

                            ))}


                            {/* LAST CTA */}

                            <div className="hidden h-[430px] w-[500px] shrink-0 items-center justify-center lg:flex">

                                <div>

                                    <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#7557ff]">
                                        Clients Love Us
                                    </p>

                                    <h3 className="text-5xl font-semibold leading-[1.05]">
                                        Let&apos;s Create
                                        <br />
                                        Something Great.
                                    </h3>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* ===========================
                        PROGRESS
                    =========================== */}

                    <div className="mx-auto mt-8 hidden w-full max-w-[1400px] shrink-0 lg:block">

                        <div className="h-px overflow-hidden bg-white/10">

                            <div
                                ref={progressRef}
                                className="h-full w-full bg-[#7557ff]"
                            />

                        </div>

                        <div className="mt-4 flex items-center justify-between">

                            <span className="text-xs uppercase tracking-[0.25em] text-white/30">
                                Scroll to explore
                            </span>

                            <span className="text-xs uppercase tracking-[0.25em] text-white/30">
                                01 —{" "}
                                {String(
                                    testimonials.length
                                ).padStart(2, "0")}
                            </span>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}