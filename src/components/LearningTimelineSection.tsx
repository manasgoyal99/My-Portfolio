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
      className="relative border-t border-slate-200 py-24 dark:border-slate-800/70 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
            05 // Learning Timeline
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white sm:text-4xl">
            Step-by-step progression into AI &amp; GenAI.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            From Python foundations and structured training at Excellence
            Technology to Machine Learning, Deep Learning concepts, and
            Generative AI projects.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-slate-200 dark:bg-slate-800 sm:left-3.5"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transformOrigin: "top center" }}
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-sky-500 via-indigo-500 to-emerald-500 dark:from-sky-400 dark:via-indigo-400 dark:to-emerald-400 sm:left-3.5"
          />

          <div className="space-y-6">
            {TIMELINE_STAGES.map((item, idx) => (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="group relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] h-2.5 w-2.5 rounded-full border border-sky-500 bg-slate-50 shadow-[0_0_10px_rgba(2,132,199,0.4)] transition-transform duration-300 group-hover:scale-125 dark:border-sky-400 dark:bg-[#06080d] dark:shadow-[0_0_10px_rgba(56,189,248,0.45)] sm:-left-[30px]"
                />

                <div className="arch-card rounded-[22px] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tracking-[0.16em] text-sky-600 uppercase dark:text-sky-400">
                      {item.stage}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {item.context}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.focus.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-[10px] text-slate-700 dark:border-slate-800 dark:bg-slate-950/75 dark:text-slate-300"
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
