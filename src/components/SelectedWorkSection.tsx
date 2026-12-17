"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, Globe, Sparkles, X } from "lucide-react";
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
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 dark:border-slate-800/80 dark:bg-[#05070c] ${
        tall ? "h-56 sm:h-64" : "h-48"
      }`}
    >
      <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {type === "voice" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                EDGE TTS · TRANSLATION
              </span>
              <span className="rounded border border-slate-700 bg-slate-800/90 px-2 py-0.5 text-slate-200">
                FLASK · JS
              </span>
            </div>
            <div className="my-auto flex h-16 items-center justify-center gap-1.5">
              {[28, 52, 78, 42, 92, 60, 84, 38, 72, 50, 80, 36].map((h, i) => (
                <span
                  key={i}
                  className={`w-1.5 rounded-full ${
                    i % 3 === 0
                      ? "bg-gradient-to-t from-sky-500/40 to-sky-300"
                      : "bg-gradient-to-t from-indigo-500/35 to-slate-200"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
              <span>TEXT → TRANSLATE → SPEECH</span>
              <span className="text-sky-300">AUDIO UI</span>
            </div>
          </div>
        )}

        {type === "mediqueue" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                MEDIQUEUE · FLASK
              </span>
              <span className="rounded border border-slate-700 bg-slate-800/90 px-2 py-0.5 text-slate-200">
                HOSPITAL WORKFLOW
              </span>
            </div>
            <div className="my-auto space-y-2">
              {[
                { label: "Token #01 · Consultation", state: "ACTIVE", ok: true },
                { label: "Token #02 · Diagnostics", state: "QUEUED", ok: false },
                { label: "Token #03 · Check-In", state: "WAITING", ok: false },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5 font-mono text-[10px] text-slate-300"
                >
                  <span>{row.label}</span>
                  <span className={row.ok ? "text-emerald-400" : "text-slate-500"}>
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
              <span>PATIENT QUEUE ROUTING</span>
              <span className="text-sky-300">HTML · CSS</span>
            </div>
          </div>
        )}

        {type === "tradewise" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                TRADEWISE · YAHOO FINANCE
              </span>
              <span className="rounded border border-slate-700 bg-slate-800/90 px-2 py-0.5 text-slate-200">
                PLOTLY · STREAMLIT
              </span>
            </div>
            <svg viewBox="0 0 260 76" className="my-auto h-20 w-full" fill="none" aria-hidden="true">
              <path
                d="M4 60 L36 46 L68 52 L102 32 L134 38 L168 18 L202 26 L232 10 L256 15"
                stroke="#818cf8"
                strokeOpacity="0.6"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
              <path
                d="M4 64 L36 42 L68 48 L102 28 L134 34 L168 14 L202 22 L232 6 L256 11"
                stroke="#38bdf8"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M4 64 L36 42 L68 48 L102 28 L134 34 L168 14 L202 22 L232 6 L256 11 L256 74 L4 74 Z"
                fill="rgba(56, 189, 248, 0.08)"
              />
            </svg>
            <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
              <span>OHLC · MOVING AVERAGES</span>
              <span className="text-sky-300">PANDAS · NUMPY</span>
            </div>
          </div>
        )}

        {type === "house" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                REGRESSION · VALUATION
              </span>
              <span className="rounded border border-slate-700 bg-slate-800/90 px-2 py-0.5 text-slate-200">
                SCIKIT-LEARN
              </span>
            </div>
            <div className="my-auto grid h-20 grid-cols-6 items-end gap-2 px-1">
              {[38, 54, 66, 78, 88, 96].map((h, i) => (
                <div
                  key={i}
                  className={`w-full rounded-t-md ${
                    i === 5
                      ? "bg-gradient-to-t from-sky-500/40 to-sky-300"
                      : "bg-gradient-to-t from-indigo-500/20 to-indigo-400/75"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
              <span>FEATURES → PRICE ESTIMATE</span>
              <span className="text-sky-300">STREAMLIT</span>
            </div>
          </div>
        )}

        {type === "student" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                LOGISTIC REGRESSION
              </span>
              <span className="rounded border border-slate-700 bg-slate-800/90 px-2 py-0.5 text-slate-200">
                CLASSIFIER
              </span>
            </div>
            <div className="my-auto space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Pass Probability</span>
                <span className="font-mono text-[11px] text-emerald-400">
                  BINARY OUTPUT
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800 p-0.5">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-indigo-400 to-sky-400" />
              </div>
              <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-slate-300">
                <div className="rounded border border-slate-800 bg-slate-950/70 py-1.5 text-center">
                  Study Hrs
                </div>
                <div className="rounded border border-slate-800 bg-slate-950/70 py-1.5 text-center">
                  Attendance
                </div>
                <div className="rounded border border-slate-800 bg-slate-950/70 py-1.5 text-center">
                  Scores
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
              <span>ACADEMIC INDICATORS</span>
              <span className="text-sky-300">STREAMLIT</span>
            </div>
          </div>
        )}

        {type === "hotel" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                FIVE STAR HOTEL · FLASK
              </span>
              <span className="rounded border border-slate-700 bg-slate-800/90 px-2 py-0.5 text-slate-200">
                SQLITE
              </span>
            </div>
            <div className="my-auto grid grid-cols-2 gap-2">
              {[
                { label: "ROOMS", value: "Standard · Deluxe · Suite" },
                { label: "GUESTS", value: "Registration" },
                { label: "BOOKINGS", value: "Check-In / Out" },
                { label: "BILLING", value: "12% GST Auto" },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5"
                >
                  <p className="font-mono text-[9px] text-slate-500">{cell.label}</p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-slate-200">
                    {cell.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
              <span>HOTEL OPERATIONS</span>
              <span className="text-sky-300">PYTHON FLASK</span>
            </div>
          </div>
        )}

        {type === "medihistory" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                MEDIHISTORY AI · CONCEPT
              </span>
              <span className="rounded border border-amber-400/25 bg-amber-400/10 px-2 py-0.5 text-amber-300">
                IN PROGRESS
              </span>
            </div>
            <div className="my-auto space-y-2 rounded-xl border border-slate-800 bg-slate-950/70 p-3 font-mono text-[10px] text-slate-300">
              <p className="text-sky-400">pipeline: LangChain + RAG</p>
              <p className="text-slate-400">
                task: Summarize &amp; query clinical history notes
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-400">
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
      className="relative border-t border-slate-200 py-24 dark:border-slate-800/70 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
              01 // Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white sm:text-4xl">
              Practical builds across AI, ML &amp; Web Apps.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Real projects hosted on my GitHub, alongside active concepts in
              development. Inspect details or open each verified repository.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-250 cursor-pointer ${
                    active
                      ? "border-sky-600 bg-sky-600 font-semibold text-white dark:border-sky-400 dark:bg-sky-400 dark:text-slate-950"
                      : "border-slate-300 bg-white text-slate-600 hover:border-sky-500/60 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="arch-card group flex h-full flex-col justify-between rounded-[22px] p-5"
            >
              <div>
                <ProjectVisualPreview type={project.previewType} />

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-sky-700 uppercase dark:border-slate-800 dark:bg-slate-900/80 dark:text-sky-300">
                    {project.category}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-medium ${
                      project.status === "Completed"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-slate-800/90 dark:bg-slate-950/70 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-slate-800/80">
                <div className="flex flex-wrap items-center gap-2">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 font-mono text-[11px] text-slate-800 transition-colors hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-white"
                    >
                      <GitHubIcon size={13} />
                      <span>GitHub</span>
                      <ArrowUpRight size={12} />
                    </a>
                  ) : (
                    <span className="inline-flex cursor-default select-none items-center gap-1.5 rounded-full border border-dashed border-slate-300 px-3 py-1.5 font-mono text-[10px] text-slate-500 dark:border-slate-800">
                      <GitHubIcon size={12} />
                      <span>Repo Pending</span>
                    </span>
                  )}

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 px-3.5 py-1.5 font-mono text-[11px] font-medium text-white hover:bg-sky-500 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
                    >
                      <Globe size={12} />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span
                      title="Live demo not currently hosted"
                      className="inline-flex cursor-default select-none items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1.5 font-mono text-[10px] text-slate-500 dark:border-slate-800/80"
                    >
                      <Globe size={11} />
                      <span>Local App</span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-sky-600 transition-colors hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
                >
                  <Eye size={13} />
                  <span>Details</span>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md dark:bg-black/80"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0b101b] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-600 transition-colors hover:border-sky-500/60 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase">
                <span className="text-sky-600 dark:text-sky-400">
                  {selectedProject.category}
                </span>
                <span className="text-slate-400 dark:text-slate-600">·</span>
                <span
                  className={
                    selectedProject.status === "Completed"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-amber-600 dark:text-amber-400"
                  }
                >
                  {selectedProject.status}
                </span>
              </div>

              <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {selectedProject.subtitle}
              </p>

              <div className="mt-5">
                <ProjectVisualPreview type={selectedProject.previewType} tall />
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-slate-200 py-4 dark:border-slate-800">
                {selectedProject.highlights.map((h) => (
                  <div key={h.label}>
                    <p className="font-mono text-[10px] text-slate-500 uppercase">
                      {h.label}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100 sm:text-sm">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                  KEY FEATURES
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 dark:border-slate-800/80 dark:bg-slate-900/50 dark:text-slate-300"
                    >
                      <Sparkles
                        size={13}
                        className="mt-0.5 shrink-0 text-sky-600 dark:text-sky-400"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[10px] text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-5 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-sky-500 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
                  >
                    <GitHubIcon size={15} />
                    <span>VIEW GITHUB REPOSITORY</span>
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="inline-flex cursor-default select-none items-center gap-2 rounded-full border border-dashed border-slate-300 px-4 py-2 font-mono text-xs text-slate-500 dark:border-slate-700">
                    <GitHubIcon size={14} />
                    <span>Repository Not Yet Published</span>
                  </span>
                )}
                <span className="font-mono text-[10px] text-slate-500">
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
