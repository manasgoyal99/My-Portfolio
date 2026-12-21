"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, FileText, GraduationCap, MapPin, Sparkles, Target } from "lucide-react";
import { ABOUT_PROFILE, PERSONAL_INFO } from "@/data/portfolio";

interface AboutSectionProps {
  onOpenResume?: () => void;
}

const PILLAR_ICONS = [Cpu, GraduationCap, Sparkles, Target];

export function AboutSection({ onOpenResume }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-cyan-400">
              {ABOUT_PROFILE.eyebrow}
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F4F7FF] sm:text-5xl">
              Aspiring AI, ML &amp;{" "}
              <span className="italic text-[#104A9C] dark:text-cyan-300">
                GenAI Developer
              </span>
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
              {ABOUT_PROFILE.summary}
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            01
          </span>
        </div>

        {/* Interactive Profile Summary & 4 Authentic Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="arch-card flex flex-col justify-between rounded-[24px] p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#104A9C] uppercase dark:text-cyan-400">
                  DEVELOPER PROFILE
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Open to AI/ML Roles</span>
                </span>
              </div>

              <h3 className="font-serif-display mt-4 text-3xl text-[#0C2146] dark:text-[#F4F7FF]">
                {PERSONAL_INFO.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#0C2146]/75 dark:text-slate-300">
                {PERSONAL_INFO.intro}
              </p>

              <div className="mt-5 space-y-2 border-t border-[#0C2146]/10 pt-4 font-mono text-xs text-[#0C2146]/75 dark:border-white/10 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin
                    size={13}
                    className="shrink-0 text-[#104A9C] dark:text-cyan-400"
                  />
                  <span>Haryana · Studying in {PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap
                    size={13}
                    className="shrink-0 text-[#104A9C] dark:text-cyan-400"
                  />
                  <span>BCA · MRSPTU, Bathinda</span>
                </div>
              </div>
            </div>

            {onOpenResume && (
              <div className="mt-6 border-t border-[#0C2146]/10 pt-5 dark:border-white/10">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#104A9C] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#0D3E84] dark:bg-gradient-to-r dark:from-cyan-400 dark:to-sky-400 dark:text-[#060913] dark:hover:from-cyan-300 dark:hover:to-sky-300 cursor-pointer"
                >
                  <FileText size={14} />
                  <span>Preview &amp; Download Resume</span>
                </button>
              </div>
            )}
          </motion.div>

          {/* Right 2x2 Interactive Pillars */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_PROFILE.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="arch-card group flex flex-col justify-between rounded-[22px] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0C2146]/10 bg-[#EEF4FD] text-[#104A9C] transition-colors group-hover:border-[#104A9C]/40 dark:border-white/10 dark:bg-[#060913] dark:text-cyan-400 dark:group-hover:border-cyan-400/50">
                        <Icon size={17} />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#0C2146]/55 uppercase dark:text-slate-400">
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="font-serif-display mt-4 text-2xl text-[#0C2146] dark:text-[#F4F7FF]">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#0C2146]/75 dark:text-slate-300 sm:text-sm">
                      {pillar.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
