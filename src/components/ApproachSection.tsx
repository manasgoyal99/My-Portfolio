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
      className="relative border-t border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-7">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-sky-400 uppercase">
              ENGINEERING WORKFLOW
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-white sm:text-5xl">
              From Data to{" "}
              <span className="italic text-sky-400">Deployment</span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-400">
              Eight structured stages turning raw datasets and ideas into
              deployed machine learning applications.
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-7xl">
            03
          </span>
        </div>

        {/* Active Stage Inspector Banner */}
        <div className="arch-card mt-10 mb-6 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-sky-400">
                <Terminal size={14} />
                <span>STEP {current.step} OF 08</span>
                <span className="opacity-40">·</span>
                <span className="uppercase opacity-75">Active Stage</span>
              </div>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {current.summary}
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#06080F] p-4 lg:min-w-[300px]">
              <div>
                <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                  TOOLS &amp; TAGS
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {current.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-[#0B101C] px-2.5 py-1 font-mono text-[10px] text-sky-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-white/10 pt-2.5">
                <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                  STAGE OUTPUT
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <Layers size={12} />
                  <span>{current.output}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Connected Step Progress Bar */}
          <div className="mt-6 hidden items-center gap-2 border-t border-white/[0.08] pt-5 md:flex">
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
                        ? "bg-blue-600 text-white"
                        : passed
                        ? "border border-sky-400/50 bg-sky-500/15 text-sky-300"
                        : "border border-white/15 text-slate-400 hover:border-sky-400"
                    }`}
                  >
                    {stage.step}
                  </button>
                  {idx < APPROACH_STAGES.length - 1 && (
                    <span
                      className={`h-0.5 flex-1 rounded-full transition-colors ${
                        idx < activeIdx ? "bg-sky-500" : "bg-white/10"
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* 8 Stage Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {APPROACH_STAGES.map((stage, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <motion.button
                key={stage.step}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                onClick={() => setActiveIdx(idx)}
                className={`arch-card group flex flex-col justify-between rounded-2xl p-5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "border-sky-400/60 bg-[#0F172A]"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-sm font-semibold ${
                        isSelected ? "text-sky-400" : "text-slate-500"
                      }`}
                    >
                      {stage.step}
                    </span>
                    {idx < APPROACH_STAGES.length - 1 && (
                      <ArrowRight
                        size={14}
                        className="text-slate-600 transition-colors group-hover:text-sky-400"
                      />
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-3">
                  {stage.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-white/[0.08] bg-[#06080F] px-2 py-0.5 font-mono text-[10px] text-slate-300"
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
