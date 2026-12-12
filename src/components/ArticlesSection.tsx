"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, FileText } from "lucide-react";
import { ARTICLES, ArticleItem } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const ARTICLE_CATEGORIES = [
  "All",
  "Python",
  "Machine Learning",
  "Data Analysis",
  "Artificial Intelligence",
  "Generative AI",
] as const;

export function ArticlesSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof ARTICLE_CATEGORIES)[number]>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleArticles =
    selectedCategory === "All"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory);

  const toggleExpand = (article: ArticleItem) => {
    setExpandedId((prev) => (prev === article.id ? null : article.id));
  };

  return (
    <section
      id="articles"
      className="relative border-t border-white/[0.07] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="07"
          label="TECHNICAL INSIGHTS"
          title="Articles & engineering notes."
          subtitle="Topic drafts and outlines for upcoming technical notes (not yet published)."
          rightSlot={
            <div className="flex flex-wrap gap-2">
              {ARTICLE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all duration-300 ease-out cursor-pointer ${
                      active
                        ? "border-white bg-white text-zinc-950 shadow-[0_0_20px_rgba(255,255,255,0.14)]"
                        : "border-white/10 bg-[#111114] text-zinc-400 hover:border-red-500/45 hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article, idx) => {
            const isExpanded = expandedId === article.id;
            return (
              <motion.article
                key={article.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="hud-card group flex flex-col justify-between rounded-[22px] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-white/10 bg-[#0b0b0e] px-2.5 py-1 font-mono text-[10px] text-zinc-300 transition-colors duration-300 group-hover:border-red-500/35 group-hover:text-white">
                      {article.category}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {article.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-white">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {article.summary}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/45 p-3.5">
                      <p className="mb-2 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                        Planned Outline
                      </p>
                      <ul className="space-y-1.5 text-xs text-zinc-300">
                        {article.takeaways.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <FileText
                              size={12}
                              className="mt-0.5 shrink-0 text-red-400"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="font-mono text-[11px] text-zinc-500">
                    {article.readTime}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleExpand(article)}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-300 transition-colors duration-250 hover:text-red-400 cursor-pointer"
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
