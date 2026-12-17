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
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-[#DFB963]">
              AI &amp; GENAI DEVELOPMENT
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9] sm:text-5xl">
              Intelligent{" "}
              <span className="italic text-[#104A9C] dark:text-[#DFB963]">
                Workflows
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-[#0C2146]/65 dark:text-slate-400">
              Applying AI fundamentals, ML pipelines, RAG, and local LLMs to
              practical software
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            04
          </span>
        </div>

        <div className="arch-card mt-10 mb-10 rounded-[24px] p-6 sm:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Workflow
                size={18}
                className="text-[#104A9C] dark:text-[#DFB963]"
              />
              <span className="font-mono text-xs font-semibold tracking-wider text-[#0C2146] uppercase dark:text-[#F6F2E9]">
                Blueprint · {currentArch.label}
              </span>
            </div>

            <div className="inline-flex rounded-full border border-[#0C2146]/12 bg-[#EEF4FD] p-1 dark:border-white/10 dark:bg-[#0B1324]">
              <button
                type="button"
                onClick={() => setMode("rag")}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  mode === "rag"
                    ? "bg-[#104A9C] text-white dark:bg-[#DFB963] dark:text-[#0B1324]"
                    : "text-[#0C2146]/70 hover:text-[#0C2146] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                RAG / LLM Pipeline
              </button>
              <button
                type="button"
                onClick={() => setMode("ml")}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  mode === "ml"
                    ? "bg-[#104A9C] text-white dark:bg-[#DFB963] dark:text-[#0B1324]"
                    : "text-[#0C2146]/70 hover:text-[#0C2146] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                ML App Pipeline
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {currentArch.steps.map((node, idx) => (
              <div key={node.title} className="relative flex items-center gap-3">
                <div className="w-full rounded-2xl border border-[#0C2146]/10 bg-[#EEF4FD]/75 p-4 dark:border-white/10 dark:bg-[#0B1324]/85">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#104A9C] dark:text-[#DFB963]">
                    <span>NODE 0{idx + 1}</span>
                    {idx === 0 && <Database size={12} />}
                    {idx === 1 && <Sparkles size={12} />}
                    {idx === 2 && <Bot size={12} />}
                    {idx === 3 && <Workflow size={12} />}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#0C2146] dark:text-[#F6F2E9]">
                    {node.title}
                  </p>
                  <p className="mt-1 text-xs text-[#0C2146]/65 dark:text-slate-400">
                    {node.sub}
                  </p>
                </div>
                {idx < 3 && (
                  <ArrowRight
                    size={16}
                    className="hidden shrink-0 text-[#0C2146]/30 dark:text-slate-500 md:block"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {AI_DEV_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="arch-card flex flex-col justify-between rounded-[22px] p-6"
            >
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#104A9C] uppercase dark:text-[#DFB963]">
                  {pillar.tag}
                </span>
                <h3 className="font-serif-display mt-3 text-2xl text-[#0C2146] dark:text-[#F6F2E9]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#0C2146]/10 pt-4 dark:border-white/10">
                {pillar.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#0C2146]/10 bg-[#EEF4FD] px-2.5 py-1 font-mono text-[10px] text-[#0C2146]/80 dark:border-white/10 dark:bg-[#0B1324] dark:text-slate-300"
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
