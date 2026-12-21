"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Layers, Sparkles } from "lucide-react";
import { ARSENAL_CATEGORIES, PROJECTS } from "@/data/portfolio";

export function TechnicalArsenalSection() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const visibleCategories =
    activeTab === "all"
      ? ARSENAL_CATEGORIES
      : ARSENAL_CATEGORIES.filter((c) => c.id === activeTab);

  // Match real portfolio projects referencing a selected skill keyword cleanly
  const matchingProjects = selectedSkill
    ? PROJECTS.filter((p) => {
        const key = selectedSkill.toLowerCase();
        return (
          p.technologies.some((t) => key.includes(t.toLowerCase()) || t.toLowerCase().includes(key)) ||
          p.description.toLowerCase().includes(key) ||
          p.subtitle.toLowerCase().includes(key)
        );
      })
    : [];

  return (
    <section
      id="arsenal"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-cyan-400">
              TECHNICAL SKILLS &amp; ARSENAL
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F4F7FF] sm:text-5xl">
              AI, ML &amp;{" "}
              <span className="italic text-[#104A9C] dark:text-cyan-300">
                Engineering Stack
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-[#0C2146]/65 dark:text-slate-400">
              Categorized technical capabilities across Programming, Machine
              Learning, Deep Learning, Generative AI, and Development — click any
              skill to inspect usage
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            04
          </span>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-8 mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              activeTab === "all"
                ? "border-[#104A9C] bg-[#104A9C] text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#060913]"
                : "border-[#0C2146]/12 bg-white/75 text-[#0C2146]/70 hover:border-[#104A9C]/50 dark:border-white/10 dark:bg-[#0D162B] dark:text-slate-300 dark:hover:border-cyan-400/50"
            }`}
          >
            All Categories
          </button>
          {ARSENAL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === cat.id
                  ? "border-[#104A9C] bg-[#104A9C] text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#060913]"
                  : "border-[#0C2146]/12 bg-white/75 text-[#0C2146]/70 hover:border-[#104A9C]/50 dark:border-white/10 dark:bg-[#0D162B] dark:text-slate-300 dark:hover:border-cyan-400/50"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Optional Interactive Skill-to-Project Inspector Bar */}
        {selectedSkill && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#104A9C]/25 bg-white/90 px-5 py-3.5 shadow-sm dark:border-cyan-400/30 dark:bg-[#0D162B]/90">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Sparkles
                size={14}
                className="text-[#104A9C] dark:text-cyan-400"
              />
              <span className="font-mono font-semibold text-[#104A9C] dark:text-cyan-300">
                {selectedSkill}:
              </span>
              {matchingProjects.length > 0 ? (
                <span className="text-[#0C2146]/75 dark:text-slate-300">
                  Used in{" "}
                  {matchingProjects.map((p, i) => (
                    <React.Fragment key={p.id}>
                      {i > 0 && ", "}
                      <a
                        href="#work"
                        className="font-semibold underline decoration-dotted hover:text-[#104A9C] dark:hover:text-cyan-300"
                      >
                        {p.title}
                      </a>
                    </React.Fragment>
                  ))}
                </span>
              ) : (
                <span className="text-[#0C2146]/75 dark:text-slate-300">
                  Core conceptual &amp; hands-on study focus across AI/ML labs
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="font-mono text-[11px] text-[#0C2146]/60 hover:text-[#104A9C] dark:text-slate-400 dark:hover:text-cyan-300 cursor-pointer"
            >
              Clear ×
            </button>
          </div>
        )}

        <div className="space-y-8">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45 }}
              className="rounded-[24px] border border-[#0C2146]/10 bg-white/75 p-6 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#0B1222]/75 sm:p-7"
            >
              <div className="mb-6 flex flex-col gap-1 border-b border-[#0C2146]/10 pb-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <Cpu
                    size={16}
                    className="text-[#104A9C] dark:text-cyan-400"
                  />
                  <h3 className="font-serif-display text-2xl text-[#0C2146] dark:text-[#F4F7FF]">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs text-[#0C2146]/65 dark:text-slate-400">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill) => {
                  const isActive = selectedSkill === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() =>
                        setSelectedSkill((prev) =>
                          prev === skill.name ? null : skill.name
                        )
                      }
                      className={`arch-card group flex flex-col justify-between rounded-2xl p-4 text-left cursor-pointer ${
                        isActive
                          ? "!border-[#104A9C] ring-1 ring-[#104A9C]/35 dark:!border-cyan-400 dark:ring-cyan-400/35"
                          : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#104A9C] group-hover:text-[#0E4FA8] dark:text-cyan-300 dark:group-hover:text-cyan-200">
                            {skill.name}
                          </span>
                          <Layers
                            size={12}
                            className="text-[#0C2146]/30 transition-colors group-hover:text-[#104A9C] dark:text-slate-500 dark:group-hover:text-cyan-400"
                          />
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
                          {skill.note}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
