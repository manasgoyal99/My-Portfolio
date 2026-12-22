"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  ExternalLink,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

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
      className={`relative w-full overflow-hidden bg-[#060913] ${
        tall ? "h-64 rounded-2xl border border-white/10 sm:h-80" : "h-full"
      }`}
    >
      {/* Warm / Cool Ambient Spotlight inside card matching ref_proj_new.mp4 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 38%, ${accentHex}38 0%, rgba(15,20,40,0.78) 58%, #05060B 100%)`,
        }}
      />

      <div className="relative z-10 flex h-full w-full flex-col justify-between p-5">
        {type === "stock" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>YAHOO FINANCE</span>
              <span className="text-blue-300">SCIKIT-LEARN</span>
            </div>
            <svg
              viewBox="0 0 260 110"
              className="my-auto h-36 w-full"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="30"
                x2="260"
                y2="30"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="3 3"
              />
              <line
                x1="0"
                y1="65"
                x2="260"
                y2="65"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="3 3"
              />
              <path
                d="M6 88 L42 66 L76 74 L112 46 L146 54 L182 28 L210 35"
                stroke="#60A5FA"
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
                fill="rgba(96, 165, 250, 0.14)"
              />
            </svg>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>MARKET FORECAST</span>
              <span className="text-blue-300">STREAMLIT</span>
            </div>
          </>
        )}

        {type === "house" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>MLP NEURAL NET</span>
              <span className="text-indigo-300">TENSORFLOW</span>
            </div>
            <div className="my-auto grid h-28 grid-cols-6 items-end gap-2 px-2">
              {[38, 52, 68, 76, 88, 96].map((h, i) => (
                <div
                  key={i}
                  className={`w-full rounded-t-md ${
                    i === 5
                      ? "bg-gradient-to-t from-blue-500 to-indigo-300"
                      : "bg-blue-500/40"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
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
            <div className="my-auto space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between text-xs text-slate-200">
                <span>Outcome Predictor</span>
                <span className="font-mono text-[10px] text-blue-300">
                  PASS / FAIL
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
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
            <div className="my-auto space-y-2">
              {[
                { label: "Token #01 · Consultation", state: "ACTIVE" },
                { label: "Token #02 · Diagnostics", state: "QUEUED" },
                { label: "Token #03 · Check-In", state: "WAITING" },
              ].map((row, idx) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[10px] text-slate-200"
                >
                  <span>{row.label}</span>
                  <span className={idx === 0 ? "text-sky-300" : "text-slate-500"}>
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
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
            <div className="my-auto flex h-28 items-center justify-center gap-1.5">
              {[30, 56, 86, 46, 98, 62, 88, 40, 74, 52, 82].map((h, i) => (
                <span
                  key={i}
                  className={`w-2 rounded-full ${
                    i % 2 === 0
                      ? "bg-gradient-to-t from-sky-500 to-cyan-300"
                      : "bg-gradient-to-t from-violet-500 to-indigo-300"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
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
            <div className="my-auto grid grid-cols-2 gap-2.5">
              {[
                { label: "ROOMS", value: "Suites & Tiers" },
                { label: "BILLING", value: "12% GST Auto" },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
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
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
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
            <div className="my-auto flex flex-col items-center justify-center rounded-2xl border border-dashed border-purple-400/35 bg-purple-500/[0.06] p-5 text-center">
              <Activity size={28} className="text-purple-300" />
              <p className="mt-2.5 font-mono text-xs font-semibold text-white">
                MediHistory AI
              </p>
              <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-purple-200/80">
                <Clock size={11} />
                <span>Repository pending</span>
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>PLACEHOLDER</span>
              <span className="text-purple-300">IN PROGRESS</span>
            </div>
          </>
        )}

        {type === "insurance" && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
              <span>ML ESTIMATOR</span>
              <span className="text-sky-300">COMING SOON</span>
            </div>
            <div className="my-auto flex flex-col items-center justify-center rounded-2xl border border-dashed border-sky-400/35 bg-sky-500/[0.06] p-5 text-center">
              <ShieldCheck size={28} className="text-sky-300" />
              <p className="mt-2.5 font-mono text-xs font-semibold text-white">
                Insurance Charges Prediction
              </p>
              <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-sky-200/80">
                <Clock size={11} />
                <span>Repository pending</span>
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
              <span>PLACEHOLDER</span>
              <span className="text-sky-300">IN PROGRESS</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function SelectedWorkSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  // Phase toggles cleanly between tilted 3D spinning drum ("ring") & zoomed full-card spotlight ("zoom")
  // matching https://pin.it/ykcLoLtWL (00:00 spin -> 00:01 zoom-in -> 00:02 pull back & spin -> 00:03 zoom-in)
  const [phase, setPhase] = useState<"ring" | "zoom">("ring");
  const [autoShowcase, setAutoShowcase] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [viewportWidth, setViewportWidth] = useState(1200);

  const count = PROJECTS.length;
  const activeProject = PROJECTS[activeIndex];

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Choreography loop reproducing ykcLoLtWL spin -> zoom spotlight -> pull back -> next project
  useEffect(() => {
    if (
      prefersReduced ||
      !autoShowcase ||
      isHovered ||
      selectedProject !== null
    ) {
      return;
    }

    const delay = phase === "ring" ? 1350 : 2100;
    const timer = window.setTimeout(() => {
      if (phase === "ring") {
        setPhase("zoom");
      } else {
        setPhase("ring");
        setActiveIndex((prev) => (prev + 1) % count);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    prefersReduced,
    autoShowcase,
    isHovered,
    selectedProject,
    phase,
    count,
  ]);

  const closeModal = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") {
        const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(PROJECTS[(idx + 1) % count]);
      }
      if (e.key === "ArrowLeft") {
        const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
        setSelectedProject(PROJECTS[(idx - 1 + count) % count]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject, count, closeModal]);

  const jumpTo = (idx: number) => {
    setActiveIndex((idx + count) % count);
    setPhase("ring");
  };

  const isMobile = viewportWidth < 768;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;
  // Compact 3D drum proportions matching 00:00.500 & 00:07.500 so full 3D ring sits cleanly in frame
  const cardWidth = isMobile ? 148 : isTablet ? 186 : 218;
  const cardHeight = isMobile ? 216 : isTablet ? 270 : 316;
  const cylinderRadius = isMobile ? 198 : isTablet ? 258 : 310;
  const stepAngle = 360 / count;

  return (
    <section
      id="work"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Minimal Editorial Section Header */}
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#104A9C] uppercase dark:text-blue-400">
              FEATURED PROJECTS
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-white sm:text-5xl">
              Selected{" "}
              <span className="italic text-[#104A9C] dark:text-blue-400">
                Builds
              </span>
            </h2>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            02
          </span>
        </div>

        {/* Exact Pinterest ykcLoLtWL Showcase Stage */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setHoveredCardId(null);
          }}
          className="relative mt-10 overflow-hidden rounded-[30px] border border-[#0C2146]/12 bg-[#04050A] px-4 py-10 text-white shadow-2xl dark:border-white/10 sm:px-8 sm:py-12"
        >
          {/* Curved Ambient Light Sweep on Deep Obsidian Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[580px] -translate-x-1/2 rounded-full opacity-25 blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(59,130,246,0.5) 0%, rgba(139,92,246,0.35) 60%, transparent 100%)",
            }}
          />

          {/* Main Animated Choreography Viewport */}
          <div
            className="relative mx-auto flex w-full items-center justify-center"
            style={{
              height: isMobile ? 390 : isTablet ? 450 : 490,
              perspective: isMobile ? "900px" : "1300px",
            }}
          >
            {/* 3D Tilted Open-Drum Cylindrical Ring (visible behind or actively front-stage during "ring") */}
            <motion.div
              animate={{
                scale: phase === "zoom" ? 0.84 : 1,
                opacity: phase === "zoom" ? 0.22 : 1,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: cardWidth,
                height: cardHeight,
                transformStyle: "preserve-3d",
                // Exact slight diagonal tilt from ykcLoLtWL (00:00.5, 00:02.5, 00:07.5)
                transform: `rotateX(-9deg) rotateZ(-3deg) translateZ(-${cylinderRadius}px) rotateY(${
                  -activeIndex * stepAngle
                }deg)`,
                transition: prefersReduced
                  ? "none"
                  : "transform 850ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className="relative"
            >
              {PROJECTS.map((project, idx) => {
                const angle = idx * stepAngle;
                const isHoveredCard = hoveredCardId === project.id;
                const isCurrent = idx === activeIndex;

                return (
                  <button
                    key={project.id}
                    type="button"
                    onMouseEnter={() => setHoveredCardId(project.id)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open details for ${project.title}`}
                    style={{
                      width: cardWidth,
                      height: cardHeight,
                      transform: `rotateY(${angle}deg) translateZ(${cylinderRadius}px)`,
                      // Both front & interior curved cards visible like the open ring in ykcLoLtWL
                      backfaceVisibility: "visible",
                    }}
                    className={`group absolute top-0 left-0 overflow-hidden rounded-[20px] border text-left shadow-[0_20px_55px_rgba(0,0,0,0.85)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer ${
                      isCurrent || isHoveredCard
                        ? "border-blue-400/70 brightness-110"
                        : "border-white/20 opacity-85 hover:opacity-100"
                    }`}
                  >
                    <ProjectVisualPreview
                      type={project.previewType}
                      accentHex={project.accentHex}
                    />

                    {/* Minimal Hover Reveal: Project Name */}
                    <div
                      className={`absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/95 via-black/60 to-transparent p-3.5 pt-10 transition-opacity duration-200 ${
                        isHoveredCard || isCurrent
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      <p className="font-serif-display text-lg leading-tight text-white sm:text-xl">
                        {project.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </motion.div>

            {/* Full-Card Zoom Spotlight (00:01 -> 00:02, 00:03 -> 00:04, 00:05.5 -> 00:06.5) */}
            <AnimatePresence>
              {phase === "zoom" && (
                <motion.div
                  key={`zoom-${activeProject.id}`}
                  initial={{ opacity: 0, scale: 0.62 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.68 }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setSelectedProject(activeProject)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(activeProject);
                    }
                  }}
                  aria-label={`Inspect ${activeProject.title} project details`}
                  className="absolute z-30 h-[350px] w-[265px] overflow-hidden rounded-[26px] border border-blue-400/60 bg-[#060913] shadow-[0_32px_90px_rgba(0,0,0,0.95)] sm:h-[420px] sm:w-[330px] cursor-pointer"
                >
                  <ProjectVisualPreview
                    type={activeProject.previewType}
                    accentHex={activeProject.accentHex}
                  />

                  {/* Clean Top Centered Typography matching ykcLoLtWL spotlight frames */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-black/85 via-black/45 to-transparent px-5 pt-6 pb-10 text-center">
                    <h3 className="text-lg leading-snug font-bold tracking-tight text-white drop-shadow sm:text-2xl">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1 text-[11px] font-medium text-blue-200/90">
                      {activeProject.subtitle}
                    </p>
                  </div>

                  {/* Clean Bottom Action Hint */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-black/90 to-transparent py-4">
                    <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                      Click to View Project
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Minimal Bottom Control Bar */}
          <div className="relative z-20 mt-4 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-sm font-semibold text-white">
                {activeProject.title}
              </p>
              <p className="text-xs text-slate-400">{activeProject.subtitle}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => jumpTo(activeIndex - 1)}
                aria-label="Previous project"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400 cursor-pointer"
              >
                <ArrowLeft size={13} />
              </button>

              <div className="flex items-center gap-1.5 px-1">
                {PROJECTS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Focus ${p.title}`}
                    onClick={() => jumpTo(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? "w-6 bg-blue-400"
                        : "w-1.5 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => jumpTo(activeIndex + 1)}
                aria-label="Next project"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400 cursor-pointer"
              >
                <ArrowRight size={13} />
              </button>
            </div>

            <div className="flex items-center gap-2 font-mono text-[10px]">
              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => {
                    setAutoShowcase((prev) => !prev);
                    setPhase("ring");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-slate-200 hover:border-blue-400 cursor-pointer"
                >
                  {autoShowcase ? <Pause size={10} /> : <Play size={10} />}
                  <span>{autoShowcase ? "AUTO SHOWCASE" : "PAUSED"}</span>
                </button>
              )}
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-slate-300">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
            </div>
          </div>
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
            transition={{ duration: 0.25 }}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} Details`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#0A0D18] p-6 text-white shadow-2xl sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-blue-400 uppercase">
                  {selectedProject.category} · {selectedProject.status}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = PROJECTS.findIndex(
                        (p) => p.id === selectedProject.id
                      );
                      setSelectedProject(PROJECTS[(idx - 1 + count) % count]);
                    }}
                    aria-label="Previous project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400 cursor-pointer"
                  >
                    <ArrowLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = PROJECTS.findIndex(
                        (p) => p.id === selectedProject.id
                      );
                      setSelectedProject(PROJECTS[(idx + 1) % count]);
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs text-white hover:bg-white hover:text-[#05060B] cursor-pointer"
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
                    tall
                  />

                  <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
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
                            className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-xs text-blue-200"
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
                            className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-slate-200"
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
                          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#05060B] transition-opacity hover:opacity-90"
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
