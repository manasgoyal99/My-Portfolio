"use client";

import React, { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  ExternalLink,
  Lightbulb,
  Orbit,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, ProjectItem, SmartFilterTag } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

const SMART_FILTERS: ("All" | SmartFilterTag)[] = [
  "All",
  "ML",
  "DL",
  "GenAI",
  "Python",
  "Web Development",
];

const emptySubscribe = () => () => {};
function useIsFinePointer() {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      typeof window !== "undefined"
        ? window.matchMedia("(pointer: fine)").matches
        : true,
    () => true
  );
}

function ProjectVisualPreview({
  type,
  accentHex,
  tall = false,
}: {
  type: ProjectItem["previewType"];
  accentHex: string;
  tall?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden border border-white/10 bg-[#050814] ${
        tall ? "h-64 rounded-2xl sm:h-80" : "h-full rounded-[22px]"
      }`}
    >
      {/* Atmospheric Radial Spotlight matching Reference 1 cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 35%, ${accentHex}2A 0%, rgba(12,18,38,0.6) 55%, #050814 100%)`,
        }}
      />

      <div className="relative z-10 flex h-full w-full flex-col justify-between p-5">
        {type === "stock" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>YAHOO FINANCE · ML</span>
              <span className="text-violet-300">SCIKIT-LEARN</span>
            </div>
            <svg viewBox="0 0 260 110" className="my-auto h-32 w-full" fill="none" aria-hidden="true">
              <line x1="0" y1="30" x2="260" y2="30" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="0" y1="65" x2="260" y2="65" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <path
                d="M6 88 L42 66 L76 74 L112 46 L146 54 L182 28 L210 35"
                stroke="#38BDF8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M210 35 L234 18 L254 12"
                stroke="#A78BFA"
                strokeWidth="2.8"
                strokeDasharray="5 4"
                strokeLinecap="round"
              />
              <circle cx="210" cy="35" r="4.5" fill="#A78BFA" />
              <path
                d="M6 88 L42 66 L76 74 L112 46 L146 54 L182 28 L210 35 L254 12 L254 104 L6 104 Z"
                fill="rgba(167, 139, 250, 0.14)"
              />
            </svg>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>TREND FORECASTING</span>
              <span className="text-violet-300">STREAMLIT UI</span>
            </div>
          </>
        )}

        {type === "house" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>MLP NEURAL NET</span>
              <span className="text-sky-300">TENSORFLOW</span>
            </div>
            <div className="my-auto space-y-3">
              <div className="grid h-24 grid-cols-6 items-end gap-2 px-2">
                {[38, 52, 68, 76, 88, 96].map((h, i) => (
                  <div
                    key={i}
                    className={`w-full rounded-t-md ${
                      i === 5
                        ? "bg-gradient-to-t from-sky-500 to-cyan-300"
                        : "bg-blue-500/45"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-center gap-2 font-mono text-[9px] text-sky-200/80">
                <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5">StandardScaler</span>
                <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5">Dense Layers</span>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>REGRESSION PIPELINE</span>
              <span className="text-sky-300">MAE · RMSE · R²</span>
            </div>
          </>
        )}

        {type === "student" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>LOGISTIC REGRESSION</span>
              <span className="text-amber-300">CLASSIFIER</span>
            </div>
            <div className="my-auto space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between text-xs text-slate-200">
                <span>Pass Prediction Confidence</span>
                <span className="font-mono text-[10px] text-emerald-400">BINARY</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400" />
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                Inputs: Study indicators &amp; attendance features
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>SCIKIT-LEARN</span>
              <span className="text-amber-300">STREAMLIT</span>
            </div>
          </>
        )}

        {type === "mediqueue" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>MEDIQUEUE · FLASK</span>
              <span className="text-emerald-300">HOSPITAL SYSTEM</span>
            </div>
            <div className="my-auto space-y-2">
              {[
                { label: "Token #01 · Consultation", state: "ACTIVE", ok: true },
                { label: "Token #02 · Diagnostics", state: "QUEUED", ok: false },
                { label: "Token #03 · Check-In", state: "WAITING", ok: false },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[10px] text-slate-200"
                >
                  <span>{row.label}</span>
                  <span className={row.ok ? "text-emerald-400" : "text-slate-500"}>
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>QUEUE ROUTING</span>
              <span className="text-emerald-300">HTML · CSS</span>
            </div>
          </>
        )}

        {type === "voice" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>EDGE TTS · TRANSLATION</span>
              <span className="text-cyan-300">FLASK · JS</span>
            </div>
            <div className="my-auto flex h-24 items-center justify-center gap-1.5">
              {[30, 56, 86, 46, 98, 62, 88, 40, 74, 52, 82, 44].map((h, i) => (
                <span
                  key={i}
                  className={`w-2 rounded-full ${
                    i % 2 === 0
                      ? "bg-gradient-to-t from-cyan-500 to-sky-300"
                      : "bg-gradient-to-t from-violet-500 to-indigo-300"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>TEXT → TRANSLATE → SPEECH</span>
              <span className="text-cyan-300">NEURAL AUDIO UI</span>
            </div>
          </>
        )}

        {type === "hotel" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>FIVE STAR HOTEL · FLASK</span>
              <span className="text-[#DFB963]">SQLITE</span>
            </div>
            <div className="my-auto grid grid-cols-2 gap-2.5">
              {[
                { label: "ROOMS", value: "Standard · Deluxe · Suite" },
                { label: "BILLING", value: "12% GST Automated" },
                { label: "CHECK-IN", value: "Guest Ledger" },
                { label: "STORAGE", value: "SQLite DB" },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
                >
                  <p className="font-mono text-[9px] text-slate-400">{cell.label}</p>
                  <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-100">
                    {cell.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>HOTEL OPERATIONS</span>
              <span className="text-[#DFB963]">PYTHON FLASK</span>
            </div>
          </>
        )}

        {type === "medihistory" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>HEALTHCARE · GENAI</span>
              <span className="text-purple-300">COMING SOON</span>
            </div>
            <div className="my-auto flex flex-col items-center justify-center rounded-2xl border border-dashed border-purple-400/35 bg-purple-500/[0.06] p-5 text-center">
              <Activity size={28} className="text-purple-300" />
              <p className="mt-2.5 font-mono text-xs font-semibold text-white">
                MediHistory AI
              </p>
              <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-purple-200/80">
                <Clock size={11} />
                <span>Repository &amp; details pending</span>
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>PLACEHOLDER SLOT</span>
              <span className="text-purple-300">NO FAKE METRICS</span>
            </div>
          </>
        )}

        {type === "insurance" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>INSURANCE · ML</span>
              <span className="text-cyan-300">COMING SOON</span>
            </div>
            <div className="my-auto flex flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-400/35 bg-cyan-500/[0.06] p-5 text-center">
              <ShieldCheck size={28} className="text-cyan-300" />
              <p className="mt-2.5 font-mono text-xs font-semibold text-white">
                Insurance Charges Prediction
              </p>
              <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-cyan-200/80">
                <Clock size={11} />
                <span>Repository &amp; details pending</span>
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>PLACEHOLDER SLOT</span>
              <span className="text-cyan-300">NO FAKE METRICS</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function SelectedWorkSection() {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useIsFinePointer();

  const [activeFilter, setActiveFilter] = useState<"All" | SmartFilterTag>("All");
  const [viewMode, setViewMode] = useState<"arc" | "orbit">("arc");
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [viewportWidth, setViewportWidth] = useState(1200);

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.smartFilters.includes(activeFilter));

  const safeIndex =
    filteredProjects.length > 0 ? activeIndex % filteredProjects.length : 0;
  const activeProject = filteredProjects[safeIndex] ?? null;

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Auto-advance the Reference 1 Curved Showcase gently
  useEffect(() => {
    if (
      prefersReduced ||
      !autoRotate ||
      hoveredCardId !== null ||
      selectedProject !== null ||
      filteredProjects.length <= 1
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [
    prefersReduced,
    autoRotate,
    hoveredCardId,
    selectedProject,
    filteredProjects.length,
  ]);

  const closeModal = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight" && filteredProjects.length > 0) {
        const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(
          filteredProjects[(idx + 1) % filteredProjects.length]
        );
      }
      if (e.key === "ArrowLeft" && filteredProjects.length > 0) {
        const idx = filteredProjects.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(
          filteredProjects[(idx - 1 + filteredProjects.length) % filteredProjects.length]
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject, filteredProjects, closeModal]);

  const stepCarousel = (dir: -1 | 1) => {
    if (filteredProjects.length === 0) return;
    setActiveIndex(
      (prev) => (prev + dir + filteredProjects.length) % filteredProjects.length
    );
  };

  const isMobile = viewportWidth < 768;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;
  const centerCardWidth = isMobile ? 236 : isTablet ? 270 : 300;
  const cardHeight = isMobile ? 310 : isTablet ? 360 : 395;
  const xSpacing = isMobile ? 165 : isTablet ? 215 : 245;

  return (
    <section
      id="work"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Filter / Mode Controls */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-cyan-400">
              FEATURED PROJECTS
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F4F7FF] sm:text-5xl">
              Step Into My{" "}
              <span className="italic text-[#104A9C] dark:text-cyan-300">
                AI &amp; ML Builds
              </span>
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-[#0C2146]/70 dark:text-slate-300">
              {isFinePointer
                ? "Hover any card to reveal title, description & stack — click any card to inspect full architecture and GitHub details."
                : "Swipe or tap any project preview to inspect full details and open its GitHub repository."}
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            02
          </span>
        </div>

        {/* Smart Filter Bar + View Switcher (Curved Arc vs Circular Orbit) */}
        <div className="mt-8 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {SMART_FILTERS.map((tag) => {
              const active = activeFilter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tag);
                    setActiveIndex(0);
                  }}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                    active
                      ? "border-[#104A9C] bg-[#104A9C] text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#060913]"
                      : "border-[#0C2146]/12 bg-white/80 text-[#0C2146]/75 hover:border-[#104A9C]/50 hover:text-[#0C2146] dark:border-white/10 dark:bg-[#0D162B] dark:text-slate-300 dark:hover:border-cyan-400/50"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <div className="inline-flex rounded-full border border-[#0C2146]/12 bg-white/80 p-1 dark:border-white/10 dark:bg-[#0D162B]">
            <button
              type="button"
              onClick={() => setViewMode("arc")}
              className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] font-medium transition-colors cursor-pointer ${
                viewMode === "arc"
                  ? "bg-[#104A9C] text-white dark:bg-cyan-400 dark:text-[#060913]"
                  : "text-[#0C2146]/70 dark:text-slate-300"
              }`}
            >
              Curved Stage
            </button>
            <button
              type="button"
              onClick={() => setViewMode("orbit")}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-medium transition-colors cursor-pointer ${
                viewMode === "orbit"
                  ? "bg-[#104A9C] text-white dark:bg-cyan-400 dark:text-[#060913]"
                  : "text-[#0C2146]/70 dark:text-slate-300"
              }`}
            >
              <Orbit size={11} />
              <span>Circular Orbit</span>
            </button>
          </div>
        </div>

        {/* REFERENCE 1 SHOWCASE: Curved 3D Perspective Arc Carousel Stage */}
        {filteredProjects.length > 0 && viewMode === "arc" && (
          <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#05070E] px-4 py-8 text-white shadow-2xl sm:px-8 sm:py-10">
            {/* Ambient Spotlight Behind Stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 h-[340px] w-[560px] -translate-x-1/2 rounded-full opacity-35 blur-[110px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(59,130,246,0.45) 0%, rgba(139,92,246,0.35) 60%, transparent 100%)",
              }}
            />

            {/* Top Centered Editorial Callout matching Reference 1 ("Step Into The Playscape") */}
            <div className="relative z-20 mx-auto max-w-xl text-center">
              <h3 className="font-serif-display text-3xl tracking-tight text-white sm:text-5xl">
                Interactive{" "}
                <span className="italic bg-gradient-to-r from-sky-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
                  Project Showcase
                </span>
              </h3>
              <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                {filteredProjects.length} projects across Machine Learning,
                Deep Learning, Python &amp; GenAI. Click any frame to inspect.
              </p>

              {activeProject && (
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeProject)}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 font-mono text-[11px] font-medium text-white backdrop-blur-md transition-colors hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#05070E] cursor-pointer"
                >
                  <span>Explore {activeProject.title}</span>
                  <ArrowRight size={13} />
                </button>
              )}
            </div>

            {/* Curved Horizon Card Arc */}
            <div
              className="relative mx-auto mt-6 flex w-full items-center justify-center"
              style={{
                height: cardHeight + 36,
                perspective: "1300px",
              }}
            >
              {filteredProjects.map((project, idx) => {
                const count = filteredProjects.length;
                let offset = idx - safeIndex;
                if (offset > count / 2) offset -= count;
                if (offset < -count / 2) offset += count;

                const absOff = Math.abs(offset);
                if (absOff > (isMobile ? 2 : 3)) return null;

                const isCenter = offset === 0;
                const scale = Math.max(0.64, 1 - absOff * 0.13);
                const translateX = Math.round(offset * xSpacing);
                const translateY = Math.round(absOff * absOff * 11);
                const rotateY = Math.round(offset * -9);
                const opacity = isCenter ? 1 : Math.max(0.45, 0.92 - absOff * 0.18);
                const isCardHovered = hoveredCardId === project.id;

                return (
                  <div
                    key={project.id}
                    data-cursor-label="DETAILS"
                    onMouseEnter={() => setHoveredCardId(project.id)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    aria-label={`Open details for ${project.title}`}
                    style={{
                      width: centerCardWidth,
                      height: cardHeight,
                      transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                      opacity,
                      zIndex: 30 - absOff * 5,
                      transition:
                        "transform 520ms cubic-bezier(0.22,1,0.36,1), opacity 360ms ease",
                    }}
                    className={`group absolute overflow-hidden rounded-[24px] border text-left shadow-[0_26px_70px_rgba(0,0,0,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer ${
                      isCenter
                        ? "border-cyan-400/50"
                        : "border-white/15 hover:border-cyan-400/40"
                    }`}
                  >
                    {/* Live Project Preview Canvas */}
                    <ProjectVisualPreview
                      type={project.previewType}
                      accentHex={project.accentHex}
                    />

                    {/* Always-clean subtle footer badge + full Hover Reveal (Title, Short Desc, Tech Stack) */}
                    <div
                      className={`absolute inset-x-0 bottom-0 flex flex-col justify-end p-4 transition-all duration-300 ${
                        isCardHovered || isCenter
                          ? "bg-gradient-to-t from-[#04060D] via-[#04060D]/90 to-transparent pt-14"
                          : "bg-gradient-to-t from-[#04060D]/90 via-[#04060D]/30 to-transparent pt-8"
                      }`}
                    >
                      <span
                        style={{ color: project.accentHex }}
                        className="font-mono text-[9px] font-semibold tracking-[0.18em] uppercase"
                      >
                        {project.category} · {project.status}
                      </span>

                      <h4 className="font-serif-display mt-1 text-xl leading-tight text-white sm:text-2xl">
                        {project.title}
                      </h4>

                      {/* Hover Reveal Details */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isCardHovered
                            ? "mt-2 max-h-40 opacity-100"
                            : "max-h-0 opacity-0 sm:group-hover:mt-2 sm:group-hover:max-h-40 sm:group-hover:opacity-100"
                        }`}
                      >
                        <p className="line-clamp-2 text-[11px] leading-relaxed text-slate-300">
                          {project.description}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[9px] text-cyan-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Control Bar Matching Reference 1 (01 TITLE · Progress Pills · AUTO ROTATE 01/08) */}
            {activeProject && (
              <div className="relative z-20 mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row">
                {/* Left Index & Title */}
                <div className="flex items-center gap-3 text-center sm:text-left">
                  <span className="font-mono text-2xl font-bold tracking-tight text-white">
                    {String(safeIndex + 1).padStart(2, "0")}
                  </span>
                  <div className="border-l border-white/15 pl-3">
                    <p className="font-mono text-xs font-semibold tracking-wider text-white uppercase">
                      {activeProject.title}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {activeProject.subtitle}
                    </p>
                  </div>
                </div>

                {/* Center Dot Track + Arrows */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepCarousel(-1)}
                    aria-label="Previous project"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400 cursor-pointer"
                  >
                    <ArrowLeft size={13} />
                  </button>

                  <div className="flex items-center gap-1.5 px-2">
                    {filteredProjects.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        aria-label={`Select ${p.title}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === safeIndex
                            ? "w-6 bg-cyan-400"
                            : "w-1.5 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => stepCarousel(1)}
                    aria-label="Next project"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400 cursor-pointer"
                  >
                    <ArrowRight size={13} />
                  </button>
                </div>

                {/* Right Auto Rotate & Counter */}
                <div className="flex items-center gap-2.5 font-mono text-[10px]">
                  {!prefersReduced && (
                    <button
                      type="button"
                      onClick={() => setAutoRotate((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-slate-200 hover:border-cyan-400 cursor-pointer"
                    >
                      {autoRotate ? <Pause size={10} /> : <Play size={10} />}
                      <span>AUTO ROTATE: {autoRotate ? "ON" : "OFF"}</span>
                    </button>
                  )}
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-slate-300">
                    {String(safeIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredProjects.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Secondary Preserved Circular Orbit View */}
        {filteredProjects.length > 0 && viewMode === "orbit" && (
          <div className="relative flex min-h-[460px] flex-col items-center justify-center rounded-[30px] border border-[#0C2146]/10 bg-white/80 p-6 dark:border-white/10 dark:bg-[#080D1B]/90">
            <div className="mb-6 text-center">
              <Orbit size={24} className="mx-auto text-[#104A9C] dark:text-cyan-300" />
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-[#104A9C] dark:text-cyan-300">
                CIRCULAR PROJECT CONSTELLATION ({filteredProjects.length})
              </p>
            </div>
            <div className="grid w-full grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  style={{ borderColor: `${project.accentHex}55` }}
                  className="group mx-auto flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 bg-[#060B18] p-4 text-center text-white shadow-lg transition-transform hover:scale-105 cursor-pointer sm:h-44 sm:w-44"
                >
                  <span
                    style={{ color: project.accentHex }}
                    className="font-mono text-[9px] font-semibold uppercase"
                  >
                    {project.category}
                  </span>
                  <span className="mt-1.5 text-xs font-semibold leading-snug sm:text-sm">
                    {project.title}
                  </span>
                  <span className="mt-2 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[9px] text-cyan-200">
                    Inspect
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Detailed Project View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-detail-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} Detailed Showcase`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040711]/88 p-4 backdrop-blur-2xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#0A1020] p-6 text-[#F4F7FF] shadow-[0_32px_90px_rgba(0,0,0,0.9)] sm:p-10"
            >
              {/* Top Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <span
                    style={{ backgroundColor: selectedProject.accentHex }}
                    className="h-3 w-3 rounded-full shadow-[0_0_12px_currentColor]"
                  />
                  <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                    {selectedProject.category} · {selectedProject.status}
                  </span>
                </div>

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
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400 cursor-pointer"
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
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400 cursor-pointer"
                  >
                    <ArrowRight size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close project details"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs text-white transition-colors hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#060913] cursor-pointer"
                  >
                    <X size={14} />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              {/* Detail Grid */}
              <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <ProjectVisualPreview
                    type={selectedProject.previewType}
                    accentHex={selectedProject.accentHex}
                    tall
                  />

                  <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    {selectedProject.highlights.map((h) => (
                      <div key={h.label}>
                        <p className="font-mono text-[9px] text-slate-400 uppercase">
                          {h.label}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                          {h.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4">
                    <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                      <Lightbulb size={13} />
                      <span>PROBLEM IT SOLVES</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {selectedProject.problemSolved}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <h3 className="font-serif-display text-3xl text-white sm:text-5xl">
                      {selectedProject.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-cyan-300">
                      {selectedProject.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {selectedProject.description}
                    </p>

                    <div className="mt-6">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        TECHNOLOGIES USED
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {selectedProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-cyan-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        MAIN FEATURES
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {selectedProject.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-slate-200"
                          >
                            <Sparkles
                              size={13}
                              className="mt-0.5 shrink-0 text-cyan-400"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      {selectedProject.githubUrl ? (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3 text-xs font-semibold text-[#060913] transition-opacity hover:opacity-90"
                        >
                          <GitHubIcon size={15} />
                          <span>Open GitHub Repository</span>
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-mono text-xs text-slate-300">
                          <Clock size={13} />
                          <span>GitHub Repository Coming Soon</span>
                        </span>
                      )}

                      {selectedProject.demoUrl && (
                        <a
                          href={selectedProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-semibold text-white hover:border-cyan-400"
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
