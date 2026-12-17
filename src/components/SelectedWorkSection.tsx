"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Globe, Sparkles, X } from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

const FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "AI & GenAI",
  "Machine Learning",
  "Data Analytics",
  "Web Apps",
];

function ProjectVisualPreview({
  type,
  tall = false,
}: {
  type: ProjectItem["previewType"];
  tall?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#0C2146]/10 bg-[#0B1324] dark:border-white/10 ${
        tall ? "h-56 sm:h-64" : "h-44"
      }`}
    >
      <div className="h-full w-full">
        {type === "voice" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>EDGE TTS · TRANSLATION</span>
              <span className="text-[#DFB963]">FLASK · JS</span>
            </div>
            <div className="my-auto flex h-14 items-center justify-center gap-1.5">
              {[28, 52, 78, 42, 92, 60, 84, 38, 72, 50, 80, 36].map((h, i) => (
                <span
                  key={i}
                  className={`w-1.5 rounded-full ${
                    i % 3 === 0 ? "bg-[#DFB963]" : "bg-sky-400/75"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>TEXT → TRANSLATE → SPEECH</span>
              <span className="text-[#DFB963]">AUDIO UI</span>
            </div>
          </div>
        )}

        {type === "mediqueue" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>MEDIQUEUE · FLASK</span>
              <span className="text-[#DFB963]">HOSPITAL WORKFLOW</span>
            </div>
            <div className="my-auto space-y-1.5">
              {[
                { label: "Token #01 · Consultation", state: "ACTIVE", ok: true },
                { label: "Token #02 · Diagnostics", state: "QUEUED", ok: false },
                { label: "Token #03 · Check-In", state: "WAITING", ok: false },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-slate-300"
                >
                  <span>{row.label}</span>
                  <span className={row.ok ? "text-emerald-400" : "text-slate-500"}>
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>PATIENT QUEUE ROUTING</span>
              <span className="text-[#DFB963]">HTML · CSS</span>
            </div>
          </div>
        )}

        {type === "tradewise" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>TRADEWISE · YAHOO FINANCE</span>
              <span className="text-[#DFB963]">PLOTLY · STREAMLIT</span>
            </div>
            <svg viewBox="0 0 260 72" className="my-auto h-16 w-full" fill="none" aria-hidden="true">
              <path
                d="M4 56 L36 42 L68 48 L102 28 L134 34 L168 14 L202 22 L232 6 L256 11"
                stroke="#DFB963"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M4 56 L36 42 L68 48 L102 28 L134 34 L168 14 L202 22 L232 6 L256 11 L256 70 L4 70 Z"
                fill="rgba(223, 185, 99, 0.1)"
              />
            </svg>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>OHLC · MOVING AVERAGES</span>
              <span className="text-[#DFB963]">PANDAS · NUMPY</span>
            </div>
          </div>
        )}

        {type === "house" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>REGRESSION · VALUATION</span>
              <span className="text-[#DFB963]">SCIKIT-LEARN</span>
            </div>
            <div className="my-auto grid h-16 grid-cols-6 items-end gap-2 px-1">
              {[38, 54, 66, 78, 88, 96].map((h, i) => (
                <div
                  key={i}
                  className={`w-full rounded-t ${
                    i === 5 ? "bg-[#DFB963]" : "bg-sky-400/55"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>FEATURES → PRICE ESTIMATE</span>
              <span className="text-[#DFB963]">STREAMLIT</span>
            </div>
          </div>
        )}

        {type === "student" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>LOGISTIC REGRESSION</span>
              <span className="text-[#DFB963]">CLASSIFIER</span>
            </div>
            <div className="my-auto space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Pass Probability</span>
                <span className="font-mono text-[11px] text-emerald-400">
                  BINARY OUTPUT
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-4/5 rounded-full bg-[#DFB963]" />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>ACADEMIC INDICATORS</span>
              <span className="text-[#DFB963]">STREAMLIT</span>
            </div>
          </div>
        )}

        {type === "hotel" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>FIVE STAR HOTEL · FLASK</span>
              <span className="text-[#DFB963]">SQLITE</span>
            </div>
            <div className="my-auto grid grid-cols-2 gap-2">
              {[
                { label: "ROOMS", value: "Standard · Deluxe · Suite" },
                { label: "BILLING", value: "12% GST Auto" },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5"
                >
                  <p className="font-mono text-[9px] text-slate-400">{cell.label}</p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-slate-100">
                    {cell.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>HOTEL OPERATIONS</span>
              <span className="text-[#DFB963]">PYTHON FLASK</span>
            </div>
          </div>
        )}

        {type === "medihistory" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>MEDIHISTORY AI · CONCEPT</span>
              <span className="text-amber-300">IN PROGRESS</span>
            </div>
            <div className="my-auto rounded-xl border border-white/10 bg-white/[0.03] p-3 font-mono text-[10px] text-slate-300">
              <p className="text-[#DFB963]">pipeline: LangChain + RAG</p>
              <p className="mt-1 text-slate-400">
                Clinical history summarization concept
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>RAG RETRIEVAL DESIGN</span>
              <span className="text-amber-300">IN DEVELOPMENT</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function SelectedWorkSection() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Reference-matched Section Header with Ghost Watermark 01 */}
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-[#DFB963]">
              SELECTED WORK
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9] sm:text-5xl">
              Live in{" "}
              <span className="italic text-[#104A9C] dark:text-[#DFB963]">
                Production
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-[#0C2146]/65 dark:text-slate-400">
              AI, Machine Learning, Data Analytics, and Python web applications
              built end to end
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            01
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 mb-10 flex flex-wrap gap-2">
          {FILTERS.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
                  active
                    ? "border-[#104A9C] bg-[#104A9C] text-white dark:border-[#DFB963] dark:bg-[#DFB963] dark:text-[#0B1324]"
                    : "border-[#0C2146]/12 bg-white/75 text-[#0C2146]/70 hover:border-[#104A9C]/50 hover:text-[#0C2146] dark:border-white/10 dark:bg-[#10192D] dark:text-slate-300 dark:hover:border-[#DFB963]/50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 2-Column Editorial Card Grid Matching Screenshots 3 & 4 */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="arch-card group flex flex-col justify-between rounded-[22px] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-serif-display text-2xl italic text-[#104A9C] dark:text-[#DFB963]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#0C2146]/55 uppercase dark:text-slate-400">
                    {project.category} · {project.status}
                  </span>
                </div>

                <h3 className="font-serif-display mt-4 text-3xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#0C2146]/10 bg-[#EEF4FD] px-2.5 py-0.5 font-mono text-[10px] text-[#0C2146]/80 dark:border-white/10 dark:bg-[#0B1324] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#104A9C] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-250 hover:bg-[#0D3E84] dark:bg-[#DFB963] dark:text-[#0B1324] dark:hover:bg-[#E7C677]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="inline-flex cursor-default select-none items-center gap-1.5 rounded-full border border-dashed border-[#0C2146]/20 px-4 py-2 font-mono text-[11px] text-[#0C2146]/55 dark:border-white/15 dark:text-slate-400">
                    <GitHubIcon size={13} />
                    <span>Repo Pending</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0C2146]/15 bg-white px-5 py-2.5 text-xs font-medium text-[#0C2146] transition-all duration-250 hover:border-[#104A9C]/50 dark:border-white/15 dark:bg-[#0B1324]/70 dark:text-[#F6F2E9] dark:hover:border-[#DFB963]/50 cursor-pointer"
                >
                  <span>Details</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#0C2146]/15 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#10192D] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0C2146]/15 bg-[#EEF4FD] text-[#0C2146] dark:border-white/15 dark:bg-[#0B1324] dark:text-slate-200 cursor-pointer"
              >
                <X size={16} />
              </button>

              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#104A9C] uppercase dark:text-[#DFB963]">
                {selectedProject.category} · {selectedProject.status}
              </p>

              <h3 className="font-serif-display mt-2 text-3xl text-[#0C2146] dark:text-[#F6F2E9] sm:text-4xl">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm text-[#0C2146]/65 dark:text-slate-400">
                {selectedProject.subtitle}
              </p>

              <div className="mt-5">
                <ProjectVisualPreview type={selectedProject.previewType} tall />
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[#0C2146]/10 py-4 dark:border-white/10">
                {selectedProject.highlights.map((h) => (
                  <div key={h.label}>
                    <p className="font-mono text-[10px] text-[#0C2146]/55 uppercase dark:text-slate-400">
                      {h.label}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#0C2146] dark:text-white sm:text-sm">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#0C2146]/80 dark:text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#0C2146]/55 uppercase dark:text-slate-400">
                  KEY FEATURES
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-[#0C2146]/10 bg-[#EEF4FD]/60 p-3 text-xs text-[#0C2146]/85 dark:border-white/10 dark:bg-[#0B1324]/70 dark:text-slate-300"
                    >
                      <Sparkles
                        size={13}
                        className="mt-0.5 shrink-0 text-[#104A9C] dark:text-[#DFB963]"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#0C2146]/10 pt-5 dark:border-white/10">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#104A9C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0D3E84] dark:bg-[#DFB963] dark:text-[#0B1324]"
                  >
                    <GitHubIcon size={15} />
                    <span>VIEW GITHUB REPOSITORY</span>
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#0C2146]/25 px-4 py-2 font-mono text-xs text-[#0C2146]/60 dark:border-white/20 dark:text-slate-400">
                    <Globe size={13} />
                    <span>In Development · Repo Pending</span>
                  </span>
                )}
                <span className="font-mono text-[10px] text-[#0C2146]/55 dark:text-slate-400">
                  {selectedProject.statusNote}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
