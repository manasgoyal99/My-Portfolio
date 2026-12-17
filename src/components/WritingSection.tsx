"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, FileText } from "lucide-react";
import { WRITING_PREVIEWS, WritingPreview } from "@/data/portfolio";

const WRITING_CATEGORIES = [
  "All",
  "Python",
  "Machine Learning",
  "Data Analysis",
  "Artificial Intelligence",
  "Generative AI",
] as const;

export function WritingSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof WRITING_CATEGORIES)[number]>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleArticles =
    selectedCategory === "All"
      ? WRITING_PREVIEWS
      : WRITING_PREVIEWS.filter((item) => item.category === selectedCategory);

  const toggleOutline = (item: WritingPreview) => {
    setExpandedId((prev) => (prev === item.id ? null : item.id));
  };

  return (
    <section
      id="writing"
      className="relative border-t border-slate-200 py-24 dark:border-slate-800/70 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
              07 // Writing &amp; Technical Insights
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white sm:text-4xl">
              Upcoming technical notes &amp; study guides.
            </h2>
            <p className="mt-2.5 font-mono text-xs text-slate-500 dark:text-slate-400">
              Clearly marked upcoming article previews — drafts in preparation,
              not yet published.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {WRITING_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    active
                      ? "border-sky-600 bg-sky-600 font-semibold text-white dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950"
                      : "border-slate-300 bg-white text-slate-600 hover:border-sky-500/60 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article, idx) => {
            const isExpanded = expandedId === article.id;
            return (
              <motion.article
                key={article.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="arch-card flex flex-col justify-between rounded-[22px] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[10px] text-sky-700 dark:border-slate-800 dark:bg-slate-950 dark:text-sky-300">
                      {article.category}
                    </span>
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-700 dark:border-amber-400/25 dark:text-amber-300">
                      {article.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-900 dark:text-white">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {article.summary}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/80">
                      <p className="mb-2 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                        Planned Outline
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                        {article.outline.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <FileText
                              size={12}
                              className="mt-0.5 shrink-0 text-sky-600 dark:text-sky-400"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800/80">
                  <span className="font-mono text-[11px] text-slate-500">
                    Not yet published
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleOutline(article)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-sky-600 transition-colors hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
                  >
                    <BookOpen size={13} />
                    <span>{isExpanded ? "Hide outline" : "Preview outline"}</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
