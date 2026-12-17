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
      className="relative border-t border-slate-200 py-24 dark:border-slate-800/70 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
            02 // Development Approach
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white sm:text-4xl">
            Structured pipeline from raw data to working software.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Every machine learning and AI application follows an eight-step
            engineering workflow—ensuring clean inputs, honest evaluation, and
            usable interfaces.
          </p>
        </motion.div>

        <div className="arch-card mb-8 rounded-[22px] p-6 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-sky-600 dark:text-sky-400">
                <Terminal size={14} />
                <span>STAGE {current.step}</span>
                <span className="text-slate-400 dark:text-slate-600">·</span>
                <span className="text-slate-500 uppercase dark:text-slate-400">
                  Active Focus
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                {current.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {current.summary}
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800/80 dark:bg-slate-950/70 lg:min-w-[290px]">
              <div>
                <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                  PRIMARY TOOLS
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {current.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] text-sky-700 dark:border-slate-800 dark:bg-slate-900 dark:text-sky-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-slate-200 pt-2.5 dark:border-slate-800/80">
                <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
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
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                onClick={() => setActiveIdx(idx)}
                className={`group relative flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-250 cursor-pointer ${
                  isSelected
                    ? "border-sky-500 bg-white shadow-[0_10px_30px_rgba(2,132,199,0.14)] dark:border-sky-400/70 dark:bg-slate-900/95 dark:shadow-[0_0_28px_rgba(56,189,248,0.14)]"
                    : "border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white dark:border-slate-800/80 dark:bg-slate-900/45 dark:hover:border-slate-700 dark:hover:bg-slate-900/80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isSelected
                          ? "text-sky-600 dark:text-sky-400"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {stage.step}
                    </span>
                    {idx < APPROACH_STAGES.length - 1 && (
                      <ArrowRight
                        size={13}
                        className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-500 dark:text-slate-600 dark:group-hover:text-sky-400"
                      />
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1 border-t border-slate-200 pt-2 dark:border-slate-800/70">
                  {stage.tools.slice(0, 2).map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-[10px] text-slate-500 dark:text-slate-400"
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
