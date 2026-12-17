"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { ARSENAL_CATEGORIES } from "@/data/portfolio";

export function TechnicalArsenalSection() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const visibleCategories =
    activeTab === "all"
      ? ARSENAL_CATEGORIES
      : ARSENAL_CATEGORIES.filter((c) => c.id === activeTab);

  return (
    <section
      id="arsenal"
      className="relative border-t border-slate-200 py-24 dark:border-slate-800/70 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
              03 // Technical Arsenal
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white sm:text-4xl">
              Technologies, libraries &amp; algorithms I work with.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Focused on tools I have actively studied and applied across
              analytics, machine learning models, and Generative AI builds.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                activeTab === "all"
                  ? "border-sky-600 bg-sky-600 font-semibold text-white dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950"
                  : "border-slate-300 bg-white text-slate-600 hover:border-sky-500/60 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-white"
              }`}
            >
              All
            </button>
            {ARSENAL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  activeTab === cat.id
                    ? "border-sky-600 bg-sky-600 font-semibold text-white dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950"
                    : "border-slate-300 bg-white text-slate-600 hover:border-sky-500/60 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-white"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="rounded-[24px] border border-slate-200 bg-white/75 p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/35 dark:shadow-none sm:p-7"
            >
              <div className="mb-6 flex flex-col gap-1 border-b border-slate-200 pb-4 dark:border-slate-800/80 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <Cpu size={16} className="text-sky-600 dark:text-sky-400" />
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="arch-card rounded-2xl p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
                        {skill.name}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-500/80 dark:bg-sky-400/70" />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {skill.note}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
