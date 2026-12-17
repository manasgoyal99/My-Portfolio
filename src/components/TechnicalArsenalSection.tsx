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
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-[#DFB963]">
              TECHNICAL ARSENAL
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9] sm:text-5xl">
              Tools &amp;{" "}
              <span className="italic text-[#104A9C] dark:text-[#DFB963]">
                Capabilities
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-[#0C2146]/65 dark:text-slate-400">
              Languages, libraries, machine learning algorithms, and GenAI tools
              studied and used in projects
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            03
          </span>
        </div>

        <div className="mt-8 mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              activeTab === "all"
                ? "border-[#104A9C] bg-[#104A9C] text-white dark:border-[#DFB963] dark:bg-[#DFB963] dark:text-[#0B1324]"
                : "border-[#0C2146]/12 bg-white/75 text-[#0C2146]/70 hover:border-[#104A9C]/50 dark:border-white/10 dark:bg-[#10192D] dark:text-slate-300"
            }`}
          >
            All
          </button>
          {ARSENAL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === cat.id
                  ? "border-[#104A9C] bg-[#104A9C] text-white dark:border-[#DFB963] dark:bg-[#DFB963] dark:text-[#0B1324]"
                  : "border-[#0C2146]/12 bg-white/75 text-[#0C2146]/70 hover:border-[#104A9C]/50 dark:border-white/10 dark:bg-[#10192D] dark:text-slate-300"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45 }}
              className="rounded-[24px] border border-[#0C2146]/10 bg-white/70 p-6 shadow-sm dark:border-white/10 dark:bg-[#10192D]/50 sm:p-7"
            >
              <div className="mb-6 flex flex-col gap-1 border-b border-[#0C2146]/10 pb-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <Cpu
                    size={16}
                    className="text-[#104A9C] dark:text-[#DFB963]"
                  />
                  <h3 className="font-serif-display text-2xl text-[#0C2146] dark:text-[#F6F2E9]">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs text-[#0C2146]/65 dark:text-slate-400">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="arch-card rounded-2xl p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#104A9C] dark:text-[#DFB963]">
                        {skill.name}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#104A9C]/60 dark:bg-[#DFB963]/75" />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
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
