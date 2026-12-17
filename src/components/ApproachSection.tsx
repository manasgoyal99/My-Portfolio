"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Layers, Terminal } from "lucide-react";
import { APPROACH_STAGES } from "@/data/portfolio";

export function ApproachSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = APPROACH_STAGES[activeIdx];

  return (
    <section
      id="approach"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-[#DFB963]">
              ENGINEERING APPROACH
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9] sm:text-5xl">
              From Data to{" "}
              <span className="italic text-[#104A9C] dark:text-[#DFB963]">
                Deployment
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-[#0C2146]/65 dark:text-slate-400">
              Eight structured stages turning raw datasets and ideas into usable
              software
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            02
          </span>
        </div>

        <div className="arch-card mt-10 mb-8 rounded-[22px] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#104A9C] dark:text-[#DFB963]">
                <Terminal size={14} />
                <span>STAGE {current.step}</span>
                <span className="opacity-40">·</span>
                <span className="uppercase opacity-75">Active Focus</span>
              </div>
              <h3 className="font-serif-display mt-2 text-3xl text-[#0C2146] dark:text-[#F6F2E9]">
                {current.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0C2146]/75 dark:text-slate-300">
                {current.summary}
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-[#0C2146]/10 bg-[#EEF4FD]/80 p-4 dark:border-white/10 dark:bg-[#0B1324]/80 lg:min-w-[290px]">
              <div>
                <p className="font-mono text-[10px] tracking-wider text-[#0C2146]/55 uppercase dark:text-slate-400">
                  PRIMARY TOOLS
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {current.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#0C2146]/10 bg-white px-2.5 py-1 font-mono text-[10px] text-[#104A9C] dark:border-white/10 dark:bg-[#10192D] dark:text-[#DFB963]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-[#0C2146]/10 pt-2.5 dark:border-white/10">
                <p className="font-mono text-[10px] tracking-wider text-[#0C2146]/55 uppercase dark:text-slate-400">
                  STAGE OUTPUT
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <Layers size={12} />
                  <span>{current.output}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {APPROACH_STAGES.map((stage, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <motion.button
                key={stage.step}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onClick={() => setActiveIdx(idx)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-250 cursor-pointer ${
                  isSelected
                    ? "border-[#104A9C] bg-white shadow-lg dark:border-[#DFB963] dark:bg-[#10192D]"
                    : "border-[#0C2146]/10 bg-white/75 hover:border-[#104A9C]/40 hover:bg-white dark:border-white/10 dark:bg-[#10192D]/60 dark:hover:border-[#DFB963]/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-serif-display text-xl italic ${
                        isSelected
                          ? "text-[#104A9C] dark:text-[#DFB963]"
                          : "text-[#0C2146]/45 dark:text-slate-500"
                      }`}
                    >
                      {stage.step}
                    </span>
                    {idx < APPROACH_STAGES.length - 1 && (
                      <ArrowRight
                        size={13}
                        className="text-[#0C2146]/35 transition-transform group-hover:translate-x-0.5 group-hover:text-[#104A9C] dark:text-slate-500 dark:group-hover:text-[#DFB963]"
                      />
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-[#0C2146] dark:text-[#F6F2E9]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#0C2146]/65 dark:text-slate-400 line-clamp-3">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#0C2146]/10 pt-2.5 dark:border-white/10">
                  {stage.tools.slice(0, 2).map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-[10px] text-[#0C2146]/55 dark:text-slate-400"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
