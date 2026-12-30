"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Machine Learning",
  "Web Apps",
  "AI & GenAI",
];

export function SelectedWorkSection() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const completedProjects = PROJECTS.filter((p) => p.status === "Completed");
  const upcomingProjects = PROJECTS.filter((p) => p.status !== "Completed");

  const filteredCompleted =
    activeCategory === "All"
      ? completedProjects
      : completedProjects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (e.key === "ArrowRight") {
        const idx = filteredCompleted.findIndex(
          (p) => p.id === selectedProject.id
        );
        if (idx !== -1) {
          setSelectedProject(
            filteredCompleted[(idx + 1) % filteredCompleted.length]
          );
        }
      } else if (e.key === "ArrowLeft") {
        const idx = filteredCompleted.findIndex(
          (p) => p.id === selectedProject.id
        );
        if (idx !== -1) {
          setSelectedProject(
            filteredCompleted[
              (idx - 1 + filteredCompleted.length) % filteredCompleted.length
            ]
          );
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, filteredCompleted]);

  return (
    <section
      id="work"
      className="relative border-t border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-sky-400 uppercase">
              PROJECTS &amp; ENGINEERING WORK
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-white sm:text-5xl">
              Selected{" "}
              <span className="italic text-sky-400">Applications</span>
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-slate-400">
              Practical Machine Learning, Deep Learning, AI Voice, and Flask/Streamlit
              applications — with full implementation details and direct GitHub
              repositories.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const count =
                cat === "All"
                  ? completedProjects.length
                  : completedProjects.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-blue-500 bg-blue-600 text-white"
                      : "border-white/10 bg-[#0B101C] text-slate-300 hover:border-sky-400/50 hover:text-white"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-blue-100" : "text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Structured Developer Case-Study Grid (Clear Work Details Visible) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredCompleted.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="arch-card group flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                {/* Top Metadata Row */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-md border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sky-300">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {project.status}
                    </span>
                  </div>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#06080F] text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
                    >
                      <GitHubIcon size={15} />
                    </a>
                  )}
                </div>

                {/* Project Title & Subtitle */}
                <h3 className="mt-4 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-sky-300 sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {project.subtitle}
                </p>

                {/* Concise Engineering Summary */}
                <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {/* Key Implementation Details — Always Visible */}
                <div className="mt-5">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase">
                    WHAT WAS BUILT
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-sky-400"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Architecture / Highlights Strip */}
                <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-white/[0.07] bg-[#06080F]/80 p-3">
                  {project.highlights.map((item) => (
                    <div key={item.label} className="min-w-0">
                      <p className="font-mono text-[9px] text-slate-500 uppercase">
                        {item.label}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[11px] font-medium text-slate-200">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack + Action Buttons */}
              <div className="mt-5 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-[#06080F] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#06080F] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-sky-400/50 hover:bg-[#111829] cursor-pointer"
                  >
                    <Layers size={13} className="text-sky-400" />
                    <span>View Case Study</span>
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600/15 px-3.5 py-2 font-mono text-xs font-medium text-sky-300 transition-colors hover:bg-blue-600 hover:text-white"
                    >
                      <GitHubIcon size={13} />
                      <span>GitHub Repository</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-500">
                      Repository Pending
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Upcoming / In Development Compact Strip (Honest Status) */}
        {upcomingProjects.length > 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-white/12 bg-[#090D16]/60 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-400 uppercase">
                IN DEVELOPMENT · UPCOMING REPOSITORIES
              </p>
              <span className="font-mono text-[10px] text-slate-500">
                Repositories will be linked once published
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {upcomingProjects.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-white/[0.07] bg-[#06080F]/70 p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-200">
                        {item.title}
                      </span>
                      <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[9px] text-slate-400">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-slate-500">
                    <Clock size={11} />
                    <span>Pending</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Detailed Project Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-case-study-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} Case Study`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0B101C] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-md border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-300 uppercase">
                    {selectedProject.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {selectedProject.status}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = filteredCompleted.findIndex(
                        (p) => p.id === selectedProject.id
                      );
                      if (idx !== -1) {
                        setSelectedProject(
                          filteredCompleted[
                            (idx - 1 + filteredCompleted.length) %
                              filteredCompleted.length
                          ]
                        );
                      }
                    }}
                    aria-label="Previous project"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#06080F] text-slate-300 hover:border-sky-400 hover:text-white cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = filteredCompleted.findIndex(
                        (p) => p.id === selectedProject.id
                      );
                      if (idx !== -1) {
                        setSelectedProject(
                          filteredCompleted[
                            (idx + 1) % filteredCompleted.length
                          ]
                        );
                      }
                    }}
                    aria-label="Next project"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#06080F] text-slate-300 hover:border-sky-400 hover:text-white cursor-pointer"
                  >
                    <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-xs text-white transition-colors hover:bg-white hover:text-[#06080F] cursor-pointer"
                  >
                    <X size={13} />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-sky-400">
                  {selectedProject.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {selectedProject.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#06080F] p-4 sm:grid-cols-3">
                  {selectedProject.highlights.map((h) => (
                    <div key={h.label}>
                      <p className="font-mono text-[10px] text-slate-500 uppercase">
                        {h.label}
                      </p>
                      <p className="mt-1 font-mono text-xs font-semibold text-white">
                        {h.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase">
                    IMPLEMENTATION &amp; KEY FEATURES
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 rounded-xl border border-white/[0.08] bg-[#06080F] p-3.5 text-xs leading-relaxed text-slate-200"
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-0.5 shrink-0 text-sky-400"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-slate-400 uppercase">
                    TECHNOLOGY STACK
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#06080F] px-2.5 py-1 font-mono text-xs text-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                      >
                        <GitHubIcon size={15} />
                        <span>Open GitHub Repository</span>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2 font-mono text-xs text-slate-300">
                        <Clock size={13} />
                        <span>Repository Pending</span>
                      </span>
                    )}

                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  <span className="font-mono text-[10px] text-slate-500">
                    Use ← / → keys to navigate projects
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
