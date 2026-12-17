"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Database, Sparkles, Workflow } from "lucide-react";
import { AI_DEV_PILLARS } from "@/data/portfolio";

const ARCHITECTURES = {
  rag: {
    label: "RAG & Local LLM Flow",
    steps: [
      { title: "User Prompt / Document", sub: "PDF, notes, or query" },
      { title: "Text Chunking & Retrieval", sub: "LangChain + NLP prep" },
      { title: "Local LLM Inference", sub: "Ollama open-weight model" },
      { title: "Grounded Response UI", sub: "Flask / Streamlit app" },
    ],
  },
  ml: {
    label: "ML Application Flow",
    steps: [
      { title: "Structured Data Input", sub: "CSV, SQL, or Yahoo Finance" },
      { title: "Cleaning & Features", sub: "Pandas, NumPy, PCA" },
      { title: "Model Inference", sub: "Scikit-learn (Reg / Clf)" },
      { title: "Interactive Prediction", sub: "Streamlit dashboard" },
    ],
  },
} as const;

export function AIDevelopmentSection() {
  const [mode, setMode] = useState<"rag" | "ml">("rag");
  const currentArch = ARCHITECTURES[mode];

  return (
    <section
      id="ai-development"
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
            04 // AI &amp; GenAI Development
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white sm:text-4xl">
            Building practical AI &amp; Generative AI workflows.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Focused on learning and applying foundational AI, NLP,
            Retrieval-Augmented Generation, and local LLM tooling to solve
            everyday software problems.
          </p>
        </motion.div>

        <div className="arch-card mb-10 rounded-[24px] p-6 sm:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Workflow size={18} className="text-sky-600 dark:text-sky-400" />
              <span className="font-mono text-xs font-semibold tracking-wider text-slate-800 uppercase dark:text-slate-200">
                System Blueprint · {currentArch.label}
              </span>
            </div>

            <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950">
              <button
                type="button"
                onClick={() => setMode("rag")}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                  mode === "rag"
                    ? "bg-sky-600 font-semibold text-white dark:bg-sky-400 dark:text-slate-950"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                RAG / LLM Pipeline
              </button>
              <button
                type="button"
                onClick={() => setMode("ml")}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                  mode === "ml"
                    ? "bg-sky-600 font-semibold text-white dark:bg-sky-400 dark:text-slate-950"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                ML App Pipeline
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {currentArch.steps.map((node, idx) => (
              <div key={node.title} className="relative flex items-center gap-3">
                <div className="w-full rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800/90 dark:bg-slate-950/75">
                  <div className="flex items-center justify-between font-mono text-[10px] text-sky-600 dark:text-sky-400">
                    <span>NODE 0{idx + 1}</span>
                    {idx === 0 && <Database size={12} />}
                    {idx === 1 && <Sparkles size={12} />}
                    {idx === 2 && <Bot size={12} />}
                    {idx === 3 && <Workflow size={12} />}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                    {node.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {node.sub}
                  </p>
                </div>
                {idx < 3 && (
                  <ArrowRight
                    size={16}
                    className="hidden shrink-0 text-slate-400 dark:text-slate-600 md:block"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AI_DEV_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="arch-card flex flex-col justify-between rounded-[22px] p-6"
            >
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
                  {pillar.tag}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200 pt-4 dark:border-slate-800/80">
                {pillar.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-[10px] text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
