"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Machine Learning",
  "AI & GenAI",
  "Web Apps",
];

function ProjectVisualPreview({
  type,
  accentHex,
  size = "card",
}: {
  type: ProjectItem["previewType"];
  accentHex: string;
  size?: "card" | "spotlight" | "modal";
}) {
  const heightClass =
    size === "spotlight"
      ? "h-64 sm:h-80"
      : size === "modal"
      ? "h-64 sm:h-76"
      : "h-48 sm:h-52";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050814] ${heightClass}`}
    >
      {/* Crisp subtle glowing ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${accentHex}2A 0%, rgba(10,16,36,0.75) 60%, #050814 100%)`,
        }}
      />

      <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-5">
        {type === "stock" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>YAHOO FINANCE</span>
              <span className="text-blue-300">SCIKIT-LEARN</span>
            </div>
            <svg
              viewBox="0 0 260 95"
              className="my-auto h-24 w-full sm:h-28"
              fill="none"
              aria-hidden="true"
            >
              <line x1="0" y1="25" x2="260" y2="25" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="0" y1="58" x2="260" y2="58" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <path
                d="M6 76 L42 58 L76 64 L112 40 L146 46 L182 24 L210 30"
                stroke="#60A5FA"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M210 30 L234 16 L254 10"
                stroke="#A78BFA"
                strokeWidth="2.8"
                strokeDasharray="5 4"
                strokeLinecap="round"
              />
              <circle cx="210" cy="30" r="4" fill="#A78BFA" />
              <path
                d="M6 76 L42 58 L76 64 L112 40 L146 46 L182 24 L210 30 L254 10 L254 90 L6 90 Z"
                fill="rgba(96, 165, 250, 0.14)"
              />
            </svg>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>MARKET FORECAST</span>
              <span className="text-blue-300">STREAMLIT UI</span>
            </div>
          </>
        )}

        {type === "house" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>MLP NEURAL NET</span>
              <span className="text-indigo-300">TENSORFLOW</span>
            </div>
            <div className="my-auto grid h-24 grid-cols-6 items-end gap-2 px-2">
              {[38, 52, 68, 76, 88, 96].map((h, i) => (
                <div
                  key={i}
                  className={`w-full rounded-t-md ${
                    i === 5
                      ? "bg-gradient-to-t from-blue-500 to-indigo-300"
                      : "bg-blue-500/45"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>PROPERTY VALUATION</span>
              <span className="text-indigo-300">PYTHON</span>
            </div>
          </>
        )}

        {type === "student" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>ML PREDICTION</span>
              <span className="text-violet-300">SCIKIT-LEARN</span>
            </div>
            <div className="my-auto space-y-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="flex items-center justify-between text-xs text-slate-200">
                <span>Outcome Predictor</span>
                <span className="font-mono text-[10px] text-blue-300">
                  PASS / FAIL
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>ACADEMIC INDICATORS</span>
              <span className="text-violet-300">STREAMLIT</span>
            </div>
          </>
        )}

        {type === "mediqueue" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>MEDIQUEUE</span>
              <span className="text-sky-300">FLASK</span>
            </div>
            <div className="my-auto space-y-1.5">
              {[
                { label: "Token #01 · Consultation", state: "ACTIVE" },
                { label: "Token #02 · Diagnostics", state: "QUEUED" },
                { label: "Token #03 · Check-In", state: "WAITING" },
              ].map((row, idx) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] text-slate-200"
                >
                  <span>{row.label}</span>
                  <span className={idx === 0 ? "text-sky-300" : "text-slate-500"}>
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>HOSPITAL WORKFLOW</span>
              <span className="text-sky-300">HTML · CSS</span>
            </div>
          </>
        )}

        {type === "voice" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>EDGE TTS</span>
              <span className="text-cyan-300">FLASK · JS</span>
            </div>
            <div className="my-auto flex h-20 items-center justify-center gap-1.5">
              {[30, 56, 86, 46, 98, 62, 88, 40, 74, 52, 82].map((h, i) => (
                <span
                  key={i}
                  className={`w-1.5 sm:w-2 rounded-full ${
                    i % 2 === 0
                      ? "bg-gradient-to-t from-sky-500 to-cyan-300"
                      : "bg-gradient-to-t from-violet-500 to-indigo-300"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>TRANSLATE &amp; SPEECH</span>
              <span className="text-cyan-300">AUDIO UI</span>
            </div>
          </>
        )}

        {type === "hotel" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>FIVE STAR HOTEL</span>
              <span className="text-blue-300">SQLITE</span>
            </div>
            <div className="my-auto grid grid-cols-2 gap-2">
              {[
                { label: "ROOMS", value: "Suites & Tiers" },
                { label: "BILLING", value: "12% GST Auto" },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
                >
                  <p className="font-mono text-[9px] text-slate-400">
                    {cell.label}
                  </p>
                  <p className="mt-1 truncate text-[11px] font-semibold text-white">
                    {cell.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>HOTEL MANAGEMENT</span>
              <span className="text-blue-300">PYTHON FLASK</span>
            </div>
          </>
        )}

        {type === "medihistory" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>HEALTHCARE AI</span>
              <span className="text-purple-300">COMING SOON</span>
            </div>
            <div className="my-auto flex flex-col items-center justify-center rounded-xl border border-dashed border-purple-400/35 bg-purple-500/[0.06] p-4 text-center">
              <Activity size={24} className="text-purple-300" />
              <p className="mt-2 font-mono text-xs font-semibold text-white">
                MediHistory AI
              </p>
              <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-purple-200/80">
                <Clock size={10} />
                <span>Repository pending</span>
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>IN PROGRESS</span>
              <span className="text-purple-300">GENAI</span>
            </div>
          </>
        )}

        {type === "insurance" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>ML ESTIMATOR</span>
              <span className="text-sky-300">COMING SOON</span>
            </div>
            <div className="my-auto flex flex-col items-center justify-center rounded-xl border border-dashed border-sky-400/35 bg-sky-500/[0.06] p-4 text-center">
              <ShieldCheck size={24} className="text-sky-300" />
              <p className="mt-2 font-mono text-xs font-semibold text-white">
                Insurance Charges Prediction
              </p>
              <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-sky-200/80">
                <Clock size={10} />
                <span>Repository pending</span>
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>IN PROGRESS</span>
              <span className="text-sky-300">PYTHON ML</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function SelectedWorkSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const safeIndex =
    filteredProjects.length > 0 ? spotlightIndex % filteredProjects.length : 0;
  const featured = filteredProjects[safeIndex] ?? PROJECTS[0];

  const closeModal = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") {
        const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(
          filteredProjects[(idx + 1) % filteredProjects.length]
        );
      }
      if (e.key === "ArrowLeft") {
        const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(
          filteredProjects[
            (idx - 1 + filteredProjects.length) % filteredProjects.length
          ]
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject, filteredProjects, closeModal]);

  return (
    <section
      id="work"
      className="relative border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-8">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-blue-400 uppercase">
              FEATURED PROJECTS
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-white sm:text-5xl">
              Selected{" "}
              <span className="italic text-blue-400">Builds</span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-400">
              Explore featured AI, Machine Learning, and Python web applications
              — click any card for full details
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            02
          </span>
        </div>

        {/* Clean Category Filter Bar */}
        <div className="mt-8 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setSpotlightIndex(0);
                  }}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                    active
                      ? "border-blue-500 bg-blue-500 text-white"
                      : "border-white/10 bg-[#0A1022] text-slate-300 hover:border-blue-400/50 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-slate-400">
            {filteredProjects.length} Projects
          </span>
        </div>

        {/* Top Spotlight Case-Study Stage (Smooth Switching, Crisp Non-Overlapping Graphics) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={featured.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="arch-card mb-10 rounded-[26px] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div
                onClick={() => setSelectedProject(featured)}
                className="cursor-pointer lg:col-span-6"
              >
                <ProjectVisualPreview
                  type={featured.previewType}
                  accentHex={featured.accentHex}
                  size="spotlight"
                />
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-blue-400 uppercase">
                      {String(safeIndex + 1).padStart(2, "0")} ·{" "}
                      {featured.category}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                      {featured.status}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-3 text-3xl text-white sm:text-4xl">
                    {featured.title}
                  </h3>
                  <p className="mt-1 text-sm text-blue-300">
                    {featured.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {featured.description}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-[#050814] p-3.5">
                    {featured.highlights.map((h) => (
                      <div key={h.label}>
                        <p className="font-mono text-[9px] text-slate-400 uppercase">
                          {h.label}
                        </p>
                        <p className="mt-0.5 truncate text-xs font-semibold text-white">
                          {h.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {featured.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#060914] px-2.5 py-1 font-mono text-[10px] text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Spotlight Footer & Switch Controls */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {featured.githubUrl ? (
                      <a
                        href={featured.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-400"
                      >
                        <GitHubIcon size={14} />
                        <span>Open GitHub</span>
                        <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-[11px] text-slate-300">
                        <Clock size={12} />
                        <span>Coming Soon</span>
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(featured)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-blue-400 cursor-pointer"
                    >
                      <span>Project Details</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSpotlightIndex(
                          (prev) =>
                            (prev - 1 + filteredProjects.length) %
                            filteredProjects.length
                        )
                      }
                      aria-label="Previous project"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400 cursor-pointer"
                    >
                      <ArrowLeft size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSpotlightIndex(
                          (prev) => (prev + 1) % filteredProjects.length
                        )
                      }
                      aria-label="Next project"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400 cursor-pointer"
                    >
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Clean Responsive Grid of All Projects (Every project clearly visible & clickable) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const isSpotlighted = project.id === featured.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onClick={() => {
                  setSpotlightIndex(idx);
                  setSelectedProject(project);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`arch-card group flex flex-col justify-between rounded-[22px] p-5 text-left cursor-pointer ${
                  isSpotlighted ? "!border-blue-400/55" : ""
                }`}
              >
                <div>
                  <div className="overflow-hidden rounded-2xl transition-transform duration-300 group-hover:scale-[1.015]">
                    <ProjectVisualPreview
                      type={project.previewType}
                      accentHex={project.accentHex}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-blue-400 uppercase">
                      {project.category}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-2 text-2xl leading-snug text-white transition-colors group-hover:text-blue-300">
                    {project.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#050814] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[11px]">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300"
                    >
                      <GitHubIcon size={13} />
                      <span>GitHub</span>
                      <ArrowUpRight size={12} />
                    </a>
                  ) : (
                    <span className="text-slate-500">Coming Soon</span>
                  )}

                  <span className="inline-flex items-center gap-1 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-white">
                    <span>Details</span>
                    <ArrowRight size={12} />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Detailed Project View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-detail-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} Details`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#0A1022] p-6 text-white shadow-2xl sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-blue-400 uppercase">
                  {selectedProject.category} · {selectedProject.status}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = filteredProjects.findIndex(
                        (p) => p.id === selectedProject.id
                      );
                      setSelectedProject(
                        filteredProjects[
                          (idx - 1 + filteredProjects.length) %
                            filteredProjects.length
                        ]
                      );
                    }}
                    aria-label="Previous project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400 cursor-pointer"
                  >
                    <ArrowLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = filteredProjects.findIndex(
                        (p) => p.id === selectedProject.id
                      );
                      setSelectedProject(
                        filteredProjects[(idx + 1) % filteredProjects.length]
                      );
                    }}
                    aria-label="Next project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400 cursor-pointer"
                  >
                    <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close project details"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs text-white hover:bg-white hover:text-[#060914] cursor-pointer"
                  >
                    <X size={14} />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <ProjectVisualPreview
                    type={selectedProject.previewType}
                    accentHex={selectedProject.accentHex}
                    size="modal"
                  />

                  <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-[#050814] p-4">
                    {selectedProject.highlights.map((h) => (
                      <div key={h.label}>
                        <p className="font-mono text-[9px] text-slate-400 uppercase">
                          {h.label}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-white">
                          {h.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <h3 className="font-serif-display text-3xl text-white sm:text-4xl">
                      {selectedProject.title}
                    </h3>
                    <p className="mt-1 text-sm text-blue-300">
                      {selectedProject.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {selectedProject.description}
                    </p>

                    <div className="mt-5">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        TECHNOLOGIES
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-[#050814] px-2.5 py-1 font-mono text-xs text-blue-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        MAIN FEATURES
                      </p>
                      <ul className="mt-2 space-y-2">
                        {selectedProject.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 rounded-xl border border-white/10 bg-[#050814] p-3 text-xs text-slate-200"
                          >
                            <Sparkles
                              size={13}
                              className="mt-0.5 shrink-0 text-blue-400"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      {selectedProject.githubUrl ? (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-400"
                        >
                          <GitHubIcon size={15} />
                          <span>Open GitHub</span>
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-slate-300">
                          <Clock size={13} />
                          <span>Repository Pending</span>
                        </span>
                      )}

                      {selectedProject.demoUrl && (
                        <a
                          href={selectedProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white"
                        >
                          <ExternalLink size={14} />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>

                    <span className="font-mono text-[10px] text-slate-400">
                      {selectedProject.statusNote}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
