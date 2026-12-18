"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Orbit,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

const FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "AI & GenAI",
  "Machine Learning",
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

        {type === "stock" && (
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>STOCK PREDICTION · YAHOO FINANCE</span>
              <span className="text-[#DFB963]">SCIKIT-LEARN</span>
            </div>
            <svg
              viewBox="0 0 260 76"
              className="my-auto h-18 w-full"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="24"
                x2="260"
                y2="24"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="3 3"
              />
              <line
                x1="0"
                y1="52"
                x2="260"
                y2="52"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="3 3"
              />
              <path
                d="M4 58 L38 44 L70 50 L104 32 L138 36 L172 20 L204 24"
                stroke="#38BDF8"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M204 24 L230 14 L256 9"
                stroke="#DFB963"
                strokeWidth="2.2"
                strokeDasharray="4 3"
                strokeLinecap="round"
              />
              <circle cx="204" cy="24" r="3" fill="#DFB963" />
              <path
                d="M4 58 L38 44 L70 50 L104 32 L138 36 L172 20 L204 24 L256 9 L256 72 L4 72 Z"
                fill="rgba(56, 189, 248, 0.08)"
              />
            </svg>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
              <span>TREND · FORECAST · SEABORN</span>
              <span className="text-[#DFB963]">STREAMLIT UI</span>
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
                  <p className="font-mono text-[9px] text-slate-400">
                    {cell.label}
                  </p>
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
      </div>
    </div>
  );
}

function RotatingProjectOrbit({
  projects,
  onOpenDetails,
}: {
  projects: ProjectItem[];
  onOpenDetails: (p: ProjectItem) => void;
}) {
  const prefersReduced = useReducedMotion();
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [focusedIdx, setFocusedIdx] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(1100);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (prefersReduced || !isPlaying || isHovered) {
      lastTimeRef.current = 0;
      return;
    }

    const tick = (now: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;
      setOrbitAngle((prev) => (prev + dt * 0.24) % (Math.PI * 2));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [prefersReduced, isPlaying, isHovered]);

  // Determine the project closest to the front-bottom (angle ~ Math.PI / 2)
  const count = projects.length;
  let frontIdx = focusedIdx % count;
  let bestScore = -Infinity;
  projects.forEach((_, idx) => {
    const theta = orbitAngle + (idx / count) * Math.PI * 2;
    const score = Math.sin(theta); // +1 at front-bottom of elliptical 3D orbit
    if (score > bestScore) {
      bestScore = score;
      frontIdx = idx;
    }
  });

  const activeIndex = isHovered ? focusedIdx % count : frontIdx;
  const activeProject = projects[activeIndex];

  const rotateToIndex = (targetIdx: number) => {
    const wrapped = (targetIdx + count) % count;
    setFocusedIdx(wrapped);
    const targetTheta = Math.PI / 2 - (wrapped / count) * Math.PI * 2;
    setOrbitAngle(targetTheta);
  };

  const handleOrbitKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      rotateToIndex(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      rotateToIndex(activeIndex - 1);
    }
  };

  const isCompact = viewportWidth < 768;
  const radiusX = isCompact ? Math.min(viewportWidth * 0.34, 138) : viewportWidth < 1024 ? 260 : 355;
  const radiusY = isCompact ? 82 : 128;

  return (
    <div
      tabIndex={0}
      onKeyDown={handleOrbitKeyDown}
      aria-label="Rotating Project Orbit Showcase. Use Left and Right arrow keys to cycle projects."
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative mt-10 mb-14 overflow-hidden rounded-[26px] border border-[#0C2146]/10 bg-white/80 p-5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#104A9C] dark:border-white/10 dark:bg-[#10192D]/70 dark:focus-visible:ring-[#DFB963] sm:p-8"
    >
      {/* Top Orbit Controls */}
      <div className="relative z-30 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#104A9C] uppercase dark:text-[#DFB963]">
          <Orbit size={15} />
          <span>Interactive 3D Project Orbit</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => rotateToIndex(activeIndex - 1)}
            aria-label="Previous project in orbit"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0C2146]/15 bg-white text-[#0C2146] transition-colors hover:border-[#104A9C] dark:border-white/15 dark:bg-[#0B1324] dark:text-[#F6F2E9] dark:hover:border-[#DFB963] cursor-pointer"
          >
            <ArrowLeft size={14} />
          </button>

          {!prefersReduced && (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause orbit rotation" : "Resume orbit rotation"}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0C2146]/15 bg-white px-3 py-1.5 font-mono text-[10px] font-medium text-[#0C2146] transition-colors hover:border-[#104A9C] dark:border-white/15 dark:bg-[#0B1324] dark:text-[#F6F2E9] dark:hover:border-[#DFB963] cursor-pointer"
            >
              {isPlaying ? <Pause size={11} /> : <Play size={11} />}
              <span>{isPlaying && !isHovered ? "ORBITING" : isHovered ? "PAUSED ON HOVER" : "PAUSED"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => rotateToIndex(activeIndex + 1)}
            aria-label="Next project in orbit"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0C2146]/15 bg-white text-[#0C2146] transition-colors hover:border-[#104A9C] dark:border-white/15 dark:bg-[#0B1324] dark:text-[#F6F2E9] dark:hover:border-[#DFB963] cursor-pointer"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Circular / Elliptical 3D Orbit Stage */}
      <div className="relative mx-auto mt-4 flex h-[340px] w-full items-center justify-center sm:h-[400px]">
        {/* Concentric Orbital Track Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full border border-dashed border-[#104A9C]/25 dark:border-[#DFB963]/25"
          style={{
            width: radiusX * 2,
            height: radiusY * 2,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full border border-[#0C2146]/10 dark:border-white/10"
          style={{
            width: radiusX * 1.35,
            height: radiusY * 1.35,
          }}
        />

        {/* Central Active Project Spotlight */}
        <div className="relative z-20 flex w-[230px] flex-col items-center rounded-2xl border border-[#104A9C]/25 bg-white px-4 py-4 text-center shadow-lg dark:border-[#DFB963]/35 dark:bg-[#0B1324] sm:w-[290px] sm:px-6 sm:py-5">
          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#104A9C] uppercase dark:text-[#DFB963]">
            {String(activeIndex + 1).padStart(2, "0")} · {activeProject.category}
          </span>
          <h3 className="font-serif-display mt-1.5 text-xl leading-tight text-[#0C2146] dark:text-[#F6F2E9] sm:text-2xl">
            {activeProject.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
            {activeProject.subtitle}
          </p>

          <div className="mt-3.5 flex items-center gap-2">
            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#104A9C] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#0D3E84] dark:bg-[#DFB963] dark:text-[#0B1324] dark:hover:bg-[#E7C677]"
              >
                <GitHubIcon size={12} />
                <span>GitHub</span>
                <ArrowUpRight size={11} />
              </a>
            )}
            <button
              type="button"
              onClick={() => onOpenDetails(activeProject)}
              className="inline-flex items-center gap-1 rounded-full border border-[#0C2146]/15 bg-[#EEF4FD] px-3 py-1.5 text-[11px] font-medium text-[#0C2146] transition-colors hover:border-[#104A9C] dark:border-white/15 dark:bg-[#10192D] dark:text-[#F6F2E9] dark:hover:border-[#DFB963] cursor-pointer"
            >
              <span>Details</span>
            </button>
          </div>
        </div>

        {/* Orbiting Project Nodes — rounded integer pixels to prevent text blur */}
        {projects.map((project, idx) => {
          const theta = orbitAngle + (idx / count) * Math.PI * 2;
          const x = Math.round(Math.cos(theta) * radiusX);
          const y = Math.round(Math.sin(theta) * radiusY);
          const depth = (Math.sin(theta) + 1) / 2; // 0 (back) -> 1 (front)
          const isCurrent = idx === activeIndex;

          const nodeClasses = `absolute flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition-colors duration-200 ${
            isCurrent
              ? "border-[#104A9C] bg-[#104A9C] text-white shadow-lg dark:border-[#DFB963] dark:bg-[#DFB963] dark:text-[#0B1324]"
              : "border-[#0C2146]/15 bg-white text-[#0C2146] shadow-sm hover:border-[#104A9C] dark:border-white/15 dark:bg-[#0B1324] dark:text-[#F6F2E9] dark:hover:border-[#DFB963]"
          }`;

          const posStyle: React.CSSProperties = {
            transform: `translate3d(${x}px, ${y}px, 0)`,
            zIndex: isCurrent ? 25 : Math.round(10 + depth * 10),
            opacity: isCurrent ? 1 : 0.72 + depth * 0.28,
            maxWidth: isCompact ? "132px" : "188px",
          };

          if (project.githubUrl) {
            return (
              <a
                key={project.id}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setFocusedIdx(idx)}
                onFocus={() => setFocusedIdx(idx)}
                aria-label={`Open ${project.title} GitHub repository`}
                style={posStyle}
                className={`${nodeClasses} cursor-pointer`}
              >
                <GitHubIcon size={13} className="shrink-0" />
                <span className="truncate text-[11px] font-semibold">
                  {project.title}
                </span>
                <ArrowUpRight size={11} className="shrink-0 opacity-80" />
              </a>
            );
          }

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => rotateToIndex(idx)}
              style={posStyle}
              className={`${nodeClasses} cursor-pointer`}
            >
              <span className="truncate text-[11px] font-semibold">
                {project.title}
              </span>
            </button>
          );
        })}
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
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header with Ghost Watermark 01 */}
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
              AI, Machine Learning, and Python web applications built end to end
              — click any project card to open its GitHub repository
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            01
          </span>
        </div>

        {/* Interactive Rotating Project Orbit Showcase */}
        <RotatingProjectOrbit
          projects={PROJECTS}
          onOpenDetails={(p) => setSelectedProject(p)}
        />

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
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
          <span className="font-mono text-xs text-[#0C2146]/60 dark:text-slate-400">
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </span>
        </div>

        {/* 2-Column Clickable Card Grid (zero layout projection blur) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="arch-card group relative flex flex-col justify-between rounded-[22px] p-6 sm:p-7"
            >
              {/* Full-card accessible GitHub link (no nested interactive elements) */}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} GitHub repository in a new tab`}
                  className="absolute inset-0 z-10 rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#104A9C] dark:focus-visible:ring-[#DFB963]"
                />
              )}

              <div className="relative z-0">
                <ProjectVisualPreview type={project.previewType} />

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="font-serif-display text-2xl italic text-[#104A9C] dark:text-[#DFB963]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#0C2146]/60 uppercase dark:text-slate-400">
                    {project.category} · {project.status}
                  </span>
                </div>

                <h3 className="font-serif-display mt-3 text-3xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#0C2146]/75 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#0C2146]/10 bg-[#EEF4FD] px-2.5 py-0.5 font-mono text-[10px] text-[#0C2146]/85 dark:border-white/10 dark:bg-[#0B1324] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <span className="pointer-events-none relative z-0 inline-flex items-center gap-2 rounded-full bg-[#104A9C] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-250 group-hover:bg-[#0D3E84] dark:bg-[#DFB963] dark:text-[#0B1324] dark:group-hover:bg-[#E7C677]">
                    <GitHubIcon size={14} />
                    <span>GitHub</span>
                    <ArrowUpRight size={14} />
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative z-20 inline-flex items-center gap-2 rounded-full border border-[#0C2146]/15 bg-white px-5 py-2.5 text-xs font-medium text-[#0C2146] transition-colors duration-250 hover:border-[#104A9C]/60 dark:border-white/15 dark:bg-[#0B1324]/80 dark:text-[#F6F2E9] dark:hover:border-[#DFB963]/60 cursor-pointer"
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
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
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
                {selectedProject.githubUrl && (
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
