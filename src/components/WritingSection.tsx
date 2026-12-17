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
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-[#DFB963]">
              WRITING &amp; TECHNICAL INSIGHTS
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9] sm:text-5xl">
              Notes &amp;{" "}
              <span className="italic text-[#104A9C] dark:text-[#DFB963]">
                Insights
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-[#0C2146]/65 dark:text-slate-400">
              Clearly marked upcoming article previews — drafts in preparation,
              not yet published
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            07
          </span>
        </div>

        <div className="mt-8 mb-10 flex flex-wrap gap-2">
          {WRITING_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-[#104A9C] bg-[#104A9C] text-white dark:border-[#DFB963] dark:bg-[#DFB963] dark:text-[#0B1324]"
                    : "border-[#0C2146]/12 bg-white/75 text-[#0C2146]/70 hover:border-[#104A9C]/50 dark:border-white/10 dark:bg-[#10192D] dark:text-slate-300"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article, idx) => {
            const isExpanded = expandedId === article.id;
            return (
              <motion.article
                key={article.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="arch-card flex flex-col justify-between rounded-[22px] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-[#104A9C] uppercase dark:text-[#DFB963]">
                      {article.category}
                    </span>
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-700 dark:text-amber-300">
                      {article.status}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-4 text-2xl leading-snug text-[#0C2146] dark:text-[#F6F2E9]">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
                    {article.summary}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 rounded-xl border border-[#0C2146]/10 bg-[#EEF4FD] p-3.5 dark:border-white/10 dark:bg-[#0B1324]">
                      <p className="mb-2 font-mono text-[10px] tracking-wider text-[#0C2146]/60 uppercase dark:text-slate-400">
                        Planned Outline
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#0C2146]/80 dark:text-slate-300">
                        {article.outline.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <FileText
                              size={12}
                              className="mt-0.5 shrink-0 text-[#104A9C] dark:text-[#DFB963]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#0C2146]/10 pt-4 dark:border-white/10">
                  <span className="font-mono text-[11px] text-[#0C2146]/55 dark:text-slate-400">
                    Not yet published
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleOutline(article)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#104A9C] hover:underline dark:text-[#DFB963] cursor-pointer"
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
