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
      className="relative border-t border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-7">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-sky-400 uppercase">
              LEARNING TIMELINE
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-white sm:text-5xl">
              Journey into{" "}
              <span className="italic text-sky-400">AI &amp; ML</span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-400">
              From Python fundamentals and Excellence Technology training to
              Machine Learning and Generative AI applications.
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-7xl">
            05
          </span>
        </div>

        <div ref={containerRef} className="relative mt-12 pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-white/10 sm:left-3.5"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transformOrigin: "top center" }}
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-blue-500 via-sky-400 to-emerald-400 sm:left-3.5"
          />

          <div className="space-y-5">
            {TIMELINE_STAGES.map((item, idx) => (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] h-2.5 w-2.5 rounded-full border border-sky-400 bg-[#06080F] transition-transform duration-200 group-hover:scale-125 sm:-left-[30px]"
                />

                <div className="arch-card rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-sky-400">
                      {item.stage}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {item.context}
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.focus.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-[#06080F] px-2.5 py-1 font-mono text-[10px] text-slate-300"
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
