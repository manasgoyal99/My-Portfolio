"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { TIMELINE_STAGES } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function LearningTimelineSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      line.style.transform = "scaleY(1)";
      return;
    }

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
            scrub: 0.5,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-[#DFB963]">
              LEARNING TIMELINE
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9] sm:text-5xl">
              Journey into{" "}
              <span className="italic text-[#104A9C] dark:text-[#DFB963]">
                AI &amp; ML
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-[#0C2146]/65 dark:text-slate-400">
              From Python fundamentals and Excellence Technology training to
              Generative AI applications
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            06
          </span>
        </div>

        <div ref={containerRef} className="relative mt-12 pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-[#0C2146]/15 dark:bg-white/10 sm:left-3.5"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transformOrigin: "top center" }}
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-[#104A9C] via-[#0891B2] to-emerald-500 dark:from-[#DFB963] dark:via-[#F6F2E9] dark:to-emerald-400 sm:left-3.5"
          />

          <div className="space-y-6">
            {TIMELINE_STAGES.map((item, idx) => (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="group relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] h-2.5 w-2.5 rounded-full border border-[#104A9C] bg-[#EEF4FD] transition-transform duration-300 group-hover:scale-125 dark:border-[#DFB963] dark:bg-[#0B1324] sm:-left-[30px]"
                />

                <div className="arch-card rounded-[22px] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-serif-display text-xl italic text-[#104A9C] dark:text-[#DFB963]">
                      {item.stage}
                    </span>
                    <span className="font-mono text-[11px] text-[#0C2146]/60 dark:text-slate-400">
                      {item.context}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-2 text-2xl text-[#0C2146] dark:text-[#F6F2E9]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.focus.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#0C2146]/10 bg-[#EEF4FD] px-2.5 py-1 font-mono text-[10px] text-[#0C2146]/80 dark:border-white/10 dark:bg-[#0B1324] dark:text-slate-300"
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
