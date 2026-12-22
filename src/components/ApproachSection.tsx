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
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-cyan-400">
              MACHINE LEARNING &amp; DEEP LEARNING WORKFLOW
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9] sm:text-5xl">
              From Data to{" "}
              <span className="italic text-[#104A9C] dark:text-[#DFB963]">
                Deployment
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-[#0C2146]/65 dark:text-slate-400">
              Eight structured stages turning raw datasets and ideas into
              deployed machine learning applications
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            03
          </span>
        </div>

        {/* Active Stage Inspector Banner */}
        <div className="arch-card mt-10 mb-8 rounded-[22px] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#104A9C] dark:text-[#DFB963]">
                <Terminal size={14} />
                <span>STEP {current.step} OF 08</span>
                <span className="opacity-40">·</span>
                <span className="uppercase opacity-75">Active Stage</span>
              </div>
              <h3 className="font-serif-display mt-2 text-3xl text-[#0C2146] dark:text-[#F6F2E9]">
                {current.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0C2146]/75 dark:text-slate-300">
                {current.summary}
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-[#0C2146]/10 bg-[#EEF4FD]/80 p-4 dark:border-white/10 dark:bg-[#0B1324]/80 lg:min-w-[300px]">
              <div>
                <p className="font-mono text-[10px] tracking-wider text-[#0C2146]/55 uppercase dark:text-slate-400">
                  STAGE TECHNOLOGIES &amp; TAGS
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

          {/* Connected Step Progress Bar */}
          <div className="mt-6 hidden items-center gap-2 border-t border-[#0C2146]/10 pt-5 dark:border-white/10 md:flex">
            {APPROACH_STAGES.map((stage, idx) => {
              const active = idx === activeIdx;
              const passed = idx <= activeIdx;
              return (
                <React.Fragment key={stage.step}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Select step ${stage.step}: ${stage.title}`}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#104A9C] text-white dark:bg-[#DFB963] dark:text-[#0B1324]"
                        : passed
                        ? "border border-[#104A9C]/50 bg-[#104A9C]/10 text-[#104A9C] dark:border-[#DFB963]/50 dark:bg-[#DFB963]/15 dark:text-[#DFB963]"
                        : "border border-[#0C2146]/15 text-[#0C2146]/55 hover:border-[#104A9C] dark:border-white/15 dark:text-slate-400 dark:hover:border-[#DFB963]"
                    }`}
                  >
                    {stage.step}
                  </button>
                  {idx < APPROACH_STAGES.length - 1 && (
                    <span
                      className={`h-0.5 flex-1 rounded-full transition-colors ${
                        idx < activeIdx
                          ? "bg-[#104A9C] dark:bg-[#DFB963]"
                          : "bg-[#0C2146]/10 dark:bg-white/10"
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* 8 Connected Stage Cards — Full descriptions and all tags shown crisply */}
        <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                className={`arch-card group flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-250 cursor-pointer ${
                  isSelected
                    ? "border-[#104A9C] bg-white shadow-lg dark:border-[#DFB963] dark:bg-[#131e36]"
                    : "border-[#0C2146]/10 bg-white/85 dark:border-white/10 dark:bg-[#10192D]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-serif-display text-2xl italic ${
                        isSelected
                          ? "text-[#104A9C] dark:text-[#DFB963]"
                          : "text-[#0C2146]/50 dark:text-slate-400"
                      }`}
                    >
                      {stage.step}
                    </span>
                    {idx < APPROACH_STAGES.length - 1 && (
                      <ArrowRight
                        size={14}
                        className="text-[#0C2146]/35 transition-colors group-hover:text-[#104A9C] dark:text-slate-500 dark:group-hover:text-[#DFB963]"
                      />
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-[#0C2146] dark:text-[#F6F2E9]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#0C2146]/10 pt-3 dark:border-white/10">
                  {stage.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[#0C2146]/10 bg-[#EEF4FD] px-2 py-0.5 font-mono text-[10px] text-[#0C2146]/80 dark:border-white/10 dark:bg-[#0B1324] dark:text-slate-300"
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
