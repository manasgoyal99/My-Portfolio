"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { TIMELINE_ITEMS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = progressLineRef.current;
    if (!container || !line) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.07] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          label="LEARNING TIMELINE"
          title="Continuous growth from Python to AI."
          subtitle="An overview of my learning stages, Excellence Technology training, verified workshop activities, and project milestones."
        />

        <div ref={containerRef} className="relative pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-white/10 sm:left-3.5"
          />
          <div
            ref={progressLineRef}
            aria-hidden="true"
            style={{ transformOrigin: "top center" }}
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-red-500 via-white to-zinc-500 sm:left-3.5"
          />

          <div className="space-y-8">
            {TIMELINE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] h-2.5 w-2.5 rounded-full border border-white/60 bg-[#09090b] shadow-[0_0_10px_rgba(255,255,255,0.35)] transition-all duration-300 group-hover:scale-125 group-hover:border-red-400 group-hover:bg-red-500 sm:-left-[30px]"
                />

                <div className="hud-card rounded-[22px] p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-500 uppercase transition-colors duration-300 group-hover:text-red-400">
                      {item.phase}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {item.organization}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-semibold text-white sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-[#0b0b0e] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition-colors duration-250 group-hover:border-white/15"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
