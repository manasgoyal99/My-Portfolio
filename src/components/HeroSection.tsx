"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  MapPin,
  Terminal,
} from "lucide-react";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const FOCUS_TABS = [
  {
    id: "ml",
    label: "ML & Deep Learning",
    summary: "Predictive modeling, preprocessing & TensorFlow MLP workflows.",
    projectIds: [
      "stock-market-prediction",
      "house-price-prediction",
      "student-pass-fail",
    ],
  },
  {
    id: "web",
    label: "Python Web Apps",
    summary: "Flask & SQLite applications built for real operational workflows.",
    projectIds: ["mediqueue", "five-star-hotel"],
  },
  {
    id: "genai",
    label: "AI & GenAI",
    summary: "Speech synthesis, translation & applied LLM / RAG foundations.",
    projectIds: ["ai-voice-studio"],
  },
] as const;

const TICKER_ITEMS = [
  "Python",
  "SQL",
  "NumPy",
  "Pandas",
  "Matplotlib",
  "Seaborn",
  "Scikit-learn",
  "TensorFlow",
  "Machine Learning",
  "Deep Learning",
  "Generative AI",
  "LangChain",
  "LLMs",
  "RAG",
  "Flask",
  "Streamlit",
  "Git",
  "GitHub",
];

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [activeTab, setActiveTab] =
    useState<(typeof FOCUS_TABS)[number]["id"]>("ml");
  const [copied, setCopied] = useState(false);

  const currentTab =
    FOCUS_TABS.find((t) => t.id === activeTab) ?? FOCUS_TABS[0];
  const tabProjects = PROJECTS.filter((p) =>
    (currentTab.projectIds as readonly string[]).includes(p.id)
  );
  const completedCount = PROJECTS.filter(
    (p) => p.status === "Completed"
  ).length;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-2rem)] flex-col justify-between overflow-hidden pt-24 pb-0 sm:pt-28"
    >
      {/* Subtle architectural grid & top radial studio light — no images or videos */}
      <div
        aria-hidden="true"
        className="dev-grid-bg pointer-events-none absolute inset-0 -z-10"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-96 w-[760px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.45) 0%, rgba(14,165,233,0.18) 50%, transparent 75%)",
        }}
      />

      <div className="mx-auto my-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Developer Identity & Work Entry Points */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/10 bg-[#0B101C] px-3.5 py-1.5 font-mono text-[11px] text-slate-300"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span className="text-sky-300">{PERSONAL_INFO.role}</span>
              <span className="text-slate-600">·</span>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <MapPin size={11} className="text-slate-400" />
                {PERSONAL_INFO.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
            >
              Manas Goyal.{" "}
              <span className="font-serif-display block font-normal italic text-sky-400 sm:mt-1">
                Turning datasets &amp; ideas into practical software.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
              >
                <span>Explore Projects ({completedCount})</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0B101C] px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-sky-400/50 hover:bg-[#111829] cursor-pointer"
              >
                <FileText size={14} className="text-sky-400" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
              >
                <span>Contact</span>
              </a>
            </motion.div>

            {/* Quick Developer Links + Copy Email */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-400"
            >
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B101C] px-3 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
              >
                <GitHubIcon size={13} />
                <span>@manasgoyal99</span>
                <ArrowUpRight size={11} className="text-slate-400" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B101C] px-3 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
              >
                <LinkedInIcon size={13} />
                <span>LinkedIn</span>
                <ArrowUpRight size={11} className="text-slate-400" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B101C] px-3 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={12} className="text-emerald-400" />
                    <span className="text-emerald-300">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} className="text-slate-400" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Right: Interactive Engineering Work & Focus Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <div className="arch-card overflow-hidden rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                  <Terminal size={13} className="text-sky-400" />
                  <span>engineering-focus.json</span>
                </div>
                <span className="font-mono text-[10px] text-slate-400">
                  {completedCount} VERIFIED BUILDS
                </span>
              </div>

              {/* Interactive Focus Tabs */}
              <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.06] bg-[#06080F] p-1">
                {FOCUS_TABS.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-lg px-2 py-2 font-mono text-[10px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-blue-600 text-white"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-300">
                {currentTab.summary}
              </p>

              <div className="mt-4 space-y-2.5">
                {tabProjects.map((project) => (
                  <a
                    key={project.id}
                    href="#work"
                    className="group flex items-start justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#06080F]/80 p-3.5 transition-colors hover:border-sky-400/45 hover:bg-[#0D1424]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <FolderGit2
                          size={13}
                          className="shrink-0 text-sky-400"
                        />
                        <p className="truncate text-xs font-semibold text-white group-hover:text-sky-300">
                          {project.title}
                        </p>
                      </div>
                      <p className="mt-1 truncate text-[11px] text-slate-400">
                        {project.subtitle}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/[0.08] bg-[#0B101C] px-1.5 py-0.5 font-mono text-[9px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="mt-0.5 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3.5 font-mono text-[11px] text-slate-400">
                <span>{PERSONAL_INFO.degree.split("—")[0].trim()}</span>
                <a
                  href="#work"
                  className="text-sky-400 transition-colors hover:text-sky-300"
                >
                  Inspect all work →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Tech Ticker */}
      <div className="w-full overflow-hidden border-y border-white/[0.07] bg-[#090D16] py-3">
        <div className="animate-ticker">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-6 px-3">
              {TICKER_ITEMS.map((item) => (
                <React.Fragment key={`${dup}-${item}`}>
                  <span className="font-mono text-xs text-slate-400">
                    {item}
                  </span>
                  <span className="text-[10px] text-slate-600">·</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
