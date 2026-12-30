"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  FileText,
  GraduationCap,
  MapPin,
  Server,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const PILLARS = [
  {
    icon: Database,
    title: "Data Cleaning & EDA",
    description:
      "Structuring CSV, SQL, and API datasets with Pandas & NumPy — removing missing values, normalizing inputs, and uncovering patterns with Matplotlib & Seaborn.",
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning & MLP",
    description:
      "Building supervised ML & TensorFlow Multi-Layer Perceptron pipelines evaluated with Accuracy, MAE, RMSE, and R² before deployment.",
  },
  {
    icon: Code2,
    title: "AI & Generative Workflows",
    description:
      "Creating practical AI apps including Edge TTS voice translation and exploring LangChain, LLMs, and RAG architectures.",
  },
  {
    icon: Server,
    title: "Flask & Streamlit Delivery",
    description:
      "Packaging models and logic behind interactive web interfaces with Python Flask, SQLite databases, and Streamlit dashboards.",
  },
];

interface AboutSectionProps {
  onOpenResume: () => void;
}

export function AboutSection({ onOpenResume }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-7">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-sky-400 uppercase">
              ABOUT ME
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-white sm:text-5xl">
              Developer{" "}
              <span className="italic text-sky-400">Profile &amp; Focus</span>
            </h2>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-7xl">
            01
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Bio + Academic & Training Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="arch-card rounded-2xl p-6 sm:p-7">
              <p className="font-mono text-xs text-sky-400">
                {PERSONAL_INFO.handle}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                {PERSONAL_INFO.name}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {PERSONAL_INFO.intro}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-5">
                <div className="flex items-start gap-3">
                  <GraduationCap
                    size={16}
                    className="mt-0.5 shrink-0 text-sky-400"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {PERSONAL_INFO.degree}
                    </p>
                    <p className="text-xs text-slate-400">
                      {PERSONAL_INFO.university}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Code2
                    size={16}
                    className="mt-0.5 shrink-0 text-sky-400"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Technical Training
                    </p>
                    <p className="text-xs text-slate-400">
                      {PERSONAL_INFO.training}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin size={16} className="shrink-0 text-sky-400" />
                  <p className="text-xs text-slate-300">
                    {PERSONAL_INFO.location} · Open to Internships &amp; Entry-Level Roles
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#06080F] transition-colors hover:bg-slate-200 cursor-pointer"
                >
                  <FileText size={14} />
                  <span>Preview Resume</span>
                </button>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#06080F] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
                >
                  <span>See Projects ↓</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: 4 Practical Engineering Focus Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="arch-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                        <Icon size={17} />
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
