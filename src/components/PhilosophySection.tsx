"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PHILOSOPHY_ITEMS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ctx = gsap.context(() => {
      gsap.from(".philosophy-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: grid,
          start: "top 82%",
          once: true,
        },
      });
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      className="relative border-t border-white/[0.07] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          label="PHILOSOPHY"
          title="How I approach learning and building."
          subtitle="Four principles guiding every model I train and every interface I design."
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PHILOSOPHY_ITEMS.map((item) => (
            <div
              key={item.number}
              className="philosophy-card hud-card group flex flex-col justify-between rounded-[22px] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.22em] text-zinc-500 transition-colors duration-300 group-hover:text-red-400">
                    {item.number}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-700 transition-all duration-300 group-hover:scale-125 group-hover:bg-red-500" />
                </div>

                <h3 className="mt-7 text-xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400 transition-colors duration-300 group-hover:text-zinc-300">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 h-px w-full bg-gradient-to-r from-white/15 via-white/5 to-transparent transition-all duration-300 group-hover:from-red-500/60 group-hover:via-white/20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
