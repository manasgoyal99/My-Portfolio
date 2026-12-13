"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

function ProjectPreview({
  type,
  tall = false,
}: {
  type: ProjectItem["previewType"];
  tall?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#08080b] ${
        tall ? "h-56 sm:h-64" : "h-52 sm:h-64"
      }`}
    >
      <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {type === "tradewise" && (
          <div className="flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                TRADEWISE · YAHOO FINANCE
              </span>
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-300">
                PLOTLY / STREAMLIT
              </span>
            </div>

            <div className="relative flex-1 py-2">
              <svg
                viewBox="0 0 280 92"
                className="h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="24"
                  x2="280"
                  y2="24"
                  stroke="rgba(255,255,255,0.05)"
                  strokeDasharray="3 3"
                />
                <line
                  x1="0"
                  y1="56"
                  x2="280"
                  y2="56"
                  stroke="rgba(255,255,255,0.05)"
                  strokeDasharray="3 3"
                />
                <path
                  d="M6 74 L40 60 L72 66 L106 40 L138 46 L172 24 L208 32 L240 14 L274 20"
                  stroke="#ef4444"
                  strokeOpacity="0.65"
                  strokeWidth="1.3"
                  strokeDasharray="4 3"
                />
                <path
                  d="M6 78 L40 56 L72 62 L106 36 L138 42 L172 18 L208 26 L240 9 L274 15"
                  stroke="#34d399"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M6 78 L40 56 L72 62 L106 36 L138 42 L172 18 L208 26 L240 9 L274 15 L274 90 L6 90 Z"
                  fill="rgba(52, 211, 153, 0.09)"
                />
              </svg>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-zinc-400">
              <span>OHLC · MOVING AVERAGES</span>
              <span className="text-zinc-300">PANDAS · NUMPY</span>
            </div>
          </div>
        )}

        {type === "student" && (
          <div className="flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                CLASSIFIER · LOGISTIC REG
              </span>
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-300">
                SCIKIT-LEARN
              </span>
            </div>

            <div className="my-auto space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-300">Prediction Confidence</span>
                <span className="font-mono text-[11px] text-emerald-400">
                  PASS / FAIL OUTPUT
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800/90 p-0.5">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-emerald-300" />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[10px] text-zinc-400">
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-2 text-center">
                  Study Hrs
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-2 text-center">
                  Attendance
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-2 text-center">
                  Scores
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-zinc-400">
              <span>BINARY CLASSIFICATION</span>
              <span className="text-zinc-300">STREAMLIT UI</span>
            </div>
          </div>
        )}

        {type === "house" && (
          <div className="flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                REGRESSION · VALUATION
              </span>
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-300">
                STREAMLIT APP
              </span>
            </div>

            <div className="my-auto grid h-24 grid-cols-6 items-end gap-2.5 px-1">
              {[36, 52, 64, 76, 88, 96].map((h, i) => (
                <div
                  key={i}
                  className="flex h-full flex-col justify-end gap-1"
                >
                  <div
                    className={`w-full rounded-t-md ${
                      i === 5
                        ? "bg-gradient-to-t from-red-500/40 to-red-400"
                        : "bg-gradient-to-t from-amber-500/20 to-amber-400/75"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-zinc-400">
              <span>PROPERTY FEATURES → ESTIMATE</span>
              <span className="text-zinc-300">PANDAS · NUMPY</span>
            </div>
          </div>
        )}

        {type === "mediqueue" && (
          <div className="flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                MEDIQUEUE · FLASK
              </span>
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-300">
                CLINICAL FLOW
              </span>
            </div>

            <div className="my-auto space-y-2">
              {[
                { label: "Token #01 · Consultation", state: "ACTIVE", active: true },
                { label: "Token #02 · Diagnostics", state: "QUEUED", active: false },
                { label: "Token #03 · Reception", state: "WAITING", active: false },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 font-mono text-[10px] text-zinc-300"
                >
                  <span>{row.label}</span>
                  <span
                    className={
                      row.active ? "text-emerald-400" : "text-zinc-500"
                    }
                  >
                    {row.state}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-zinc-400">
              <span>PATIENT QUEUE ROUTING</span>
              <span className="text-zinc-300">HTML · CSS · PYTHON</span>
            </div>
          </div>
        )}

        {type === "voice" && (
          <div className="flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                EDGE TTS · TRANSLATION
              </span>
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-300">
                AUDIO STUDIO
              </span>
            </div>

            <div className="my-auto flex h-20 items-center justify-center gap-1.5">
              {[24, 48, 76, 40, 92, 58, 84, 34, 70, 50, 82, 36, 62, 30].map(
                (h, i) => (
                  <span
                    key={i}
                    className={`w-1.5 rounded-full ${
                      i % 4 === 0
                        ? "bg-gradient-to-t from-red-500/45 to-red-400"
                        : "bg-gradient-to-t from-zinc-600/40 to-zinc-200"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                )
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-zinc-400">
              <span>TEXT → TRANSLATE → SPEECH</span>
              <span className="text-zinc-300">FLASK · JS</span>
            </div>
          </div>
        )}

        {type === "ecommerce" && (
          <div className="flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                E-COMMERCE ANALYTICS
              </span>
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-300">
                DATA ANALYSIS
              </span>
            </div>

            <div className="my-auto grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                <p className="font-mono text-[9px] text-zinc-500">ORDERS</p>
                <p className="mt-1.5 text-xs font-semibold text-zinc-100">
                  Cohort EDA
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                <p className="font-mono text-[9px] text-zinc-500">REVENUE</p>
                <p className="mt-1.5 text-xs font-semibold text-zinc-100">
                  Trend Splits
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                <p className="font-mono text-[9px] text-zinc-500">PRODUCTS</p>
                <p className="mt-1.5 text-xs font-semibold text-zinc-100">
                  Top SKUs
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-zinc-400">
              <span>CLEANING · VISUALIZATION</span>
              <span className="text-zinc-300">PANDAS · NUMPY</span>
            </div>
          </div>
        )}

        {type === "hotel" && (
          <div className="flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                FIVE STAR HOTEL · FLASK
              </span>
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-300">
                HOTEL MANAGEMENT
              </span>
            </div>

            <div className="my-auto grid grid-cols-2 gap-2.5">
              {[
                { label: "ROOMS", value: "Management" },
                { label: "GUESTS", value: "Registration" },
                { label: "BOOKINGS", value: "Reservations" },
                { label: "BILLING", value: "12% GST" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
                >
                  <p className="font-mono text-[9px] text-zinc-500">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-zinc-100">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[10px] text-zinc-400">
              <span>CHECK-IN · CHECK-OUT</span>
              <span className="text-zinc-300">FLASK · SQLITE</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoFlow, setAutoFlow] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [stageWidth, setStageWidth] = useState(1200);

  const dragStart = useRef<{ x: number; active: boolean; moved: boolean }>({
    x: 0,
    active: false,
    moved: false,
  });

  useEffect(() => {
    const updateWidth = () => setStageWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const stepIndex = useCallback((delta: number) => {
    setActiveIndex((prev) => (prev + delta + PROJECTS.length) % PROJECTS.length);
  }, []);

  // Smooth auto-flow left-to-right carousel matching reference video
  useEffect(() => {
    if (!autoFlow || isHovered || modalProject) return;
    const timer = window.setInterval(() => {
      stepIndex(1);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [autoFlow, isHovered, modalProject, stepIndex]);

  useEffect(() => {
    if (!modalProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalProject]);

  const activeProject = PROJECTS[activeIndex];
  const cardWidth = stageWidth < 640 ? Math.min(stageWidth - 52, 340) : stageWidth < 1024 ? 440 : 510;
  const cardGap = stageWidth < 640 ? 22 : 34;
  const stepX = cardWidth + cardGap;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStart.current = { x: e.clientX, active: true, moved: false };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current.active) return;
    if (Math.abs(e.clientX - dragStart.current.x) > 12) {
      dragStart.current.moved = true;
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current.active) return;
    const dx = e.clientX - dragStart.current.x;
    dragStart.current.active = false;
    if (Math.abs(dx) > 45) {
      stepIndex(dx < 0 ? 1 : -1);
    }
    window.setTimeout(() => {
      dragStart.current.moved = false;
    }, 60);
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Row matching reference video */}
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="font-mono text-[11px] tracking-[0.24em] text-zinc-400 uppercase">
                04 {"//"} SELECTED WORK
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.65rem]">
              Featured Builds &amp; Case Studies
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Project slides"
            >
              {PROJECTS.map((proj, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${proj.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-6 bg-amber-400"
                        : "w-1.5 bg-zinc-700 hover:bg-zinc-500"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepIndex(-1)}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111114] text-zinc-300 transition-all duration-300 hover:border-red-500/50 hover:bg-white/[0.06] hover:text-white cursor-pointer"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => stepIndex(1)}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111114] text-zinc-300 transition-all duration-300 hover:border-red-500/50 hover:bg-white/[0.06] hover:text-white cursor-pointer"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Symmetric Horizontal Coverflow Carousel Stage */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="relative mx-auto flex h-[310px] w-full items-center justify-center overflow-hidden sm:h-[360px] select-none touch-pan-y"
      >
        {PROJECTS.map((project, idx) => {
          const offset = getCircularOffset(idx, activeIndex, PROJECTS.length);
          const isCenter = offset === 0;
          const isVisible = Math.abs(offset) <= 2;
          const hasGithub = Boolean(project.githubUrl);

          const cardContent = (
            <>
              <ProjectPreview type={project.previewType} />
              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold tracking-tight text-white sm:text-lg">
                    {project.title}
                  </h3>
                </div>

                {hasGithub ? (
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-zinc-200 transition-all duration-300 group-hover:border-red-500/50 group-hover:bg-red-500/10 group-hover:text-white">
                    <GitHubIcon size={12} />
                    <span>GitHub</span>
                    <ArrowUpRight
                      size={12}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-dashed border-white/15 px-3 py-1 font-mono text-[10px] text-zinc-500">
                    <GitHubIcon size={12} />
                    <span>Repo Unavailable</span>
                  </span>
                )}
              </div>
            </>
          );

          return (
            <motion.div
              key={project.id}
              initial={false}
              animate={{
                x: offset * stepX,
                scale: isCenter ? 1 : 0.91,
                opacity: isCenter ? 1 : Math.abs(offset) === 1 ? 0.45 : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 28,
                mass: 0.9,
              }}
              style={{
                width: cardWidth,
                zIndex: isCenter ? 20 : Math.abs(offset) === 1 ? 10 : 0,
                pointerEvents: isVisible ? "auto" : "none",
              }}
              className="absolute"
            >
              {hasGithub && project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (dragStart.current.moved) {
                      e.preventDefault();
                      return;
                    }
                    setActiveIndex(idx);
                  }}
                  aria-label={`Open ${project.title} GitHub repository in a new tab`}
                  className="hud-card group block w-full rounded-[24px] p-4 sm:p-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  {cardContent}
                </a>
              ) : (
                <article
                  onClick={() => {
                    if (!dragStart.current.moved) {
                      setActiveIndex(idx);
                    }
                  }}
                  aria-label={`${project.title} (GitHub link unavailable)`}
                  className="hud-card group block w-full rounded-[24px] p-4 sm:p-5 cursor-default"
                >
                  {cardContent}
                </article>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Active Project Spotlight Bar */}
      <div className="mx-auto mt-6 max-w-6xl px-5 sm:px-8">
        <motion.div
          key={activeProject.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111114] px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-zinc-300 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              <span>{activeProject.category}</span>
            </div>

            <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {activeProject.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              {activeProject.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setModalProject(activeProject)}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-100 cursor-pointer"
              >
                <span>Case Study</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-600"
                />
              </button>

              {activeProject.githubUrl ? (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114] px-5 py-2.5 text-xs font-medium text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/50 hover:bg-red-500/10 hover:text-white"
                >
                  <GitHubIcon size={14} />
                  <span>Open GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
              ) : (
                <span className="inline-flex cursor-default select-none items-center gap-2 rounded-full border border-dashed border-white/15 px-4 py-2 font-mono text-[11px] text-zinc-500">
                  <GitHubIcon size={13} />
                  <span>Repository Unavailable</span>
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              {activeProject.description}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-y border-white/[0.07] py-4">
              {activeProject.highlights.map((item) => (
                <div key={item.label}>
                  <p className="font-mono text-[9px] tracking-[0.18em] text-zinc-500 uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-zinc-100 sm:text-sm">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {activeProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-[#111114] px-3 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-red-500/35 hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4 font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
          <div className="flex items-center gap-4">
            <span>DRAG TO BROWSE</span>
            <span>·</span>
            <button
              type="button"
              onClick={() => setAutoFlow((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-red-400 cursor-pointer"
            >
              {autoFlow ? <Pause size={11} /> : <Play size={11} />}
              <span>{autoFlow ? "AUTO-FLOW" : "PAUSED"}</span>
            </button>
          </div>
          <span>
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(PROJECTS.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] border border-white/12 bg-[#0d0d10] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close case study"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-red-500/50 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>

              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                <span>{modalProject.category}</span>
              </div>

              <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {modalProject.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                {modalProject.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {modalProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4 border-y border-white/[0.08] py-4">
                {modalProject.highlights.map((h) => (
                  <div key={h.label}>
                    <p className="font-mono text-[9px] tracking-[0.18em] text-zinc-500 uppercase">
                      {h.label}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <ProjectPreview type={modalProject.previewType} tall />
              </div>

              <div className="mt-6">
                <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                  OVERVIEW
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {modalProject.description}
                </p>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                  KEY TECHNICAL HIGHLIGHTS &amp; FEATURES
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {modalProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-xs leading-relaxed text-zinc-300"
                    >
                      <Sparkles
                        size={13}
                        className="mt-0.5 shrink-0 text-red-400"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                {modalProject.githubUrl ? (
                  <a
                    href={modalProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 font-mono text-xs text-white transition-all duration-300 hover:border-red-500/60 hover:bg-red-500/15"
                  >
                    <GitHubIcon size={15} />
                    <span>VIEW GITHUB REPOSITORY</span>
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="inline-flex cursor-default select-none items-center gap-2 rounded-full border border-dashed border-white/15 px-4 py-2 font-mono text-xs text-zinc-500">
                    <GitHubIcon size={14} />
                    <span>GitHub Repository Unavailable</span>
                  </span>
                )}

                <span className="font-mono text-[10px] text-zinc-500">
                  {modalProject.statusNote}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
