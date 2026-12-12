"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILL_GROUPS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ctx = gsap.context(() => {
      gsap.from(".skill-group-card", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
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
      id="skills"
      className="relative border-t border-white/[0.07] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          label="TECHNICAL SKILLS"
          title="Tools, algorithms, and foundations."
          subtitle="Technologies and machine learning techniques I have actively studied and applied in real projects."
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_GROUPS.map((group) => {
            const isWide = group.category === "Machine Learning";
            return (
              <div
                key={group.category}
                className={`skill-group-card hud-card group rounded-[22px] p-6 sm:p-7 ${
                  isWide ? "md:col-span-2" : ""
                }`}
              >
                <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-600 transition-colors duration-300 group-hover:bg-red-500" />
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase transition-colors duration-300 group-hover:text-zinc-300">
                    {group.tag}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-[#0b0b0e] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-red-500/45 hover:bg-red-500/[0.07] hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
