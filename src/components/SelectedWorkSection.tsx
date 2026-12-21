"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  FolderGit2,
  Lightbulb,
  Orbit,
  Pause,
  Play,
  Sparkles,
  Star,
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

interface GitHubRepoMeta {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  description: string | null;
}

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
  tall = false,
  compact = false,
}: {
  type: ProjectItem["previewType"];
  tall?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden border border-white/10 bg-[#060B18] ${
        compact
          ? "h-full rounded-full"
          : tall
          ? "h-64 rounded-2xl sm:h-80"
          : "h-44 rounded-2xl"
      }`}
    >
      <div className="h-full w-full">
        {type === "voice" && (
          <div
            className={`flex h-full flex-col justify-between ${
              compact ? "items-center justify-center p-3" : "p-5"
            }`}
          >
            {!compact && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>EDGE TTS · TRANSLATION</span>
                <span className="text-cyan-300">FLASK · JS</span>
              </div>
            )}
            <div className="my-auto flex h-12 items-center justify-center gap-1">
              {[30, 56, 82, 46, 94, 62, 86, 40, 74, 52].map((h, i) => (
                <span
                  key={i}
                  className={`rounded-full ${compact ? "w-1" : "w-1.5"} ${
                    i % 3 === 0 ? "bg-cyan-400" : "bg-violet-400/80"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            {!compact && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
                <span>TEXT → TRANSLATE → SPEECH</span>
                <span className="text-cyan-300">NEURAL AUDIO UI</span>
              </div>
            )}
          </div>
        )}

        {type === "mediqueue" && (
          <div
            className={`flex h-full flex-col justify-between ${
              compact ? "items-center justify-center p-3.5" : "p-5"
            }`}
          >
            {!compact && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>MEDIQUEUE · FLASK</span>
                <span className="text-emerald-300">HOSPITAL WORKFLOW</span>
              </div>
            )}
            <div className="my-auto w-full space-y-1.5">
              {[
                { label: compact ? "#01 Active" : "Token #01 · Consultation", state: "ACTIVE", ok: true },
                { label: compact ? "#02 Queue" : "Token #02 · Diagnostics", state: "QUEUED", ok: false },
                ...(!compact
                  ? [{ label: "Token #03 · Check-In", state: "WAITING", ok: false }]
                  : []),
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] text-slate-200"
                >
                  <span className="truncate">{row.label}</span>
                  <span className={row.ok ? "text-emerald-400" : "text-slate-500"}>
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
            {!compact && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
                <span>PATIENT QUEUE ROUTING</span>
                <span className="text-emerald-300">HTML · CSS</span>
              </div>
            )}
          </div>
        )}

        {type === "stock" && (
          <div
            className={`flex h-full flex-col justify-between ${
              compact ? "items-center justify-center p-3" : "p-5"
            }`}
          >
            {!compact && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>STOCK PREDICTION · YAHOO FINANCE</span>
                <span className="text-violet-300">SCIKIT-LEARN</span>
              </div>
            )}
            <svg
              viewBox="0 0 260 76"
              className="my-auto h-16 w-full"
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
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M204 24 L230 14 L256 9"
                stroke="#A78BFA"
                strokeWidth="2.4"
                strokeDasharray="4 3"
                strokeLinecap="round"
              />
              <circle cx="204" cy="24" r="3.5" fill="#A78BFA" />
              <path
                d="M4 58 L38 44 L70 50 L104 32 L138 36 L172 20 L204 24 L256 9 L256 72 L4 72 Z"
                fill="rgba(167, 139, 250, 0.12)"
              />
            </svg>
            {!compact && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
                <span>TREND · FORECAST · SEABORN</span>
                <span className="text-violet-300">STREAMLIT UI</span>
              </div>
            )}
          </div>
        )}

        {type === "house" && (
          <div
            className={`flex h-full flex-col justify-between ${
              compact ? "items-center justify-center p-4" : "p-5"
            }`}
          >
            {!compact && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>REGRESSION · VALUATION</span>
                <span className="text-sky-300">SCIKIT-LEARN</span>
              </div>
            )}
            <div className="my-auto grid h-14 w-full grid-cols-6 items-end gap-1.5 px-1">
              {[38, 54, 66, 78, 88, 96].map((h, i) => (
                <div
                  key={i}
                  className={`w-full rounded-t ${
                    i === 5 ? "bg-sky-400" : "bg-blue-500/45"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            {!compact && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
                <span>FEATURES → PRICE ESTIMATE</span>
                <span className="text-sky-300">STREAMLIT</span>
              </div>
            )}
          </div>
        )}

        {type === "student" && (
          <div
            className={`flex h-full flex-col justify-between ${
              compact ? "items-center justify-center p-4" : "p-5"
            }`}
          >
            {!compact && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>LOGISTIC REGRESSION</span>
                <span className="text-amber-300">CLASSIFIER</span>
              </div>
            )}
            <div className="my-auto w-full space-y-2">
              <div className="flex items-center justify-between text-[11px] text-slate-200">
                <span>Pass Score</span>
                <span className="font-mono text-[10px] text-emerald-400">
                  BINARY
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400" />
              </div>
            </div>
            {!compact && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
                <span>ACADEMIC INDICATORS</span>
                <span className="text-amber-300">STREAMLIT</span>
              </div>
            )}
          </div>
        )}

        {type === "hotel" && (
          <div
            className={`flex h-full flex-col justify-between ${
              compact ? "items-center justify-center p-3.5" : "p-5"
            }`}
          >
            {!compact && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>FIVE STAR HOTEL · FLASK</span>
                <span className="text-[#DFB963]">SQLITE</span>
              </div>
            )}
            <div className="my-auto grid w-full grid-cols-2 gap-1.5">
              {[
                { label: "ROOMS", value: compact ? "Suites" : "Standard · Deluxe · Suite" },
                { label: "GST", value: "12% Auto" },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-2"
                >
                  <p className="font-mono text-[8px] text-slate-400">
                    {cell.label}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] font-semibold text-slate-100">
                    {cell.value}
                  </p>
                </div>
              ))}
            </div>
            {!compact && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
                <span>HOTEL OPERATIONS</span>
                <span className="text-[#DFB963]">PYTHON FLASK</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function SelectedWorkSection() {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useIsFinePointer();

  const [activeFilter, setActiveFilter] = useState<"All" | SmartFilterTag>("All");
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hoveredPodId, setHoveredPodId] = useState<string | null>(null);
  const [showcaseState, setShowcaseState] = useState<{
    project: ProjectItem;
    openedByHover: boolean;
  } | null>(null);
  const [viewportWidth, setViewportWidth] = useState(1180);
  const [repoMap, setRepoMap] = useState<Record<string, GitHubRepoMeta>>({});
  const [showRepoStrip, setShowRepoStrip] = useState(false);

  const hoverTimerRef = useRef<number | null>(null);
  const canHoverCloseRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(0);

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.smartFilters.includes(activeFilter));

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Fetch public GitHub repositories for live metadata (silent graceful fallback)
  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/manasgoyal99/repos?per_page=30")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubRepoMeta[] | null) => {
        if (!active || !Array.isArray(data)) return;
        const map: Record<string, GitHubRepoMeta> = {};
        data.forEach((repo) => {
          map[repo.html_url.toLowerCase()] = repo;
        });
        setRepoMap(map);
      })
      .catch(() => {
        // Silent graceful fallback to verified local metadata
      });
    return () => {
      active = false;
    };
  }, []);

  // Continuous smooth orbital motion (pauses on hover, open modal, or reduced motion)
  useEffect(() => {
    if (
      prefersReduced ||
      !isPlaying ||
      hoveredPodId !== null ||
      showcaseState !== null ||
      filteredProjects.length <= 1
    ) {
      lastTickRef.current = 0;
      return;
    }

    const step = (now: number) => {
      if (!lastTickRef.current) lastTickRef.current = now;
      const dt = Math.min((now - lastTickRef.current) / 1000, 0.05);
      lastTickRef.current = now;
      setOrbitAngle((prev) => (prev + dt * 0.16) % (Math.PI * 2));
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [prefersReduced, isPlaying, hoveredPodId, showcaseState, filteredProjects.length]);

  const closeShowcase = useCallback(() => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setHoveredPodId(null);
    setShowcaseState(null);
  }, []);

  useEffect(() => {
    canHoverCloseRef.current = false;
    if (!showcaseState) return;

    const settleId = window.setTimeout(() => {
      canHoverCloseRef.current = true;
    }, 420);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeShowcase();
      if (e.key === "ArrowRight") {
        const list = filteredProjects.length ? filteredProjects : PROJECTS;
        const idx = list.findIndex((p) => p.id === showcaseState.project.id);
        const next = list[(idx + 1) % list.length];
        setShowcaseState({ project: next, openedByHover: false });
      }
      if (e.key === "ArrowLeft") {
        const list = filteredProjects.length ? filteredProjects : PROJECTS;
        const idx = list.findIndex((p) => p.id === showcaseState.project.id);
        const prev = list[(idx - 1 + list.length) % list.length];
        setShowcaseState({ project: prev, openedByHover: false });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(settleId);
      window.removeEventListener("keydown", onKey);
    };
  }, [showcaseState, filteredProjects, closeShowcase]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const handleCircleMouseEnter = (project: ProjectItem) => {
    setHoveredPodId(project.id);
    if (!isFinePointer || prefersReduced) return;
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      setShowcaseState({
        project,
        openedByHover: true,
      });
    }, 260);
  };

  const handleCircleMouseLeave = () => {
    setHoveredPodId(null);
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleCircleClick = (project: ProjectItem) => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setShowcaseState({
      project,
      openedByHover: false,
    });
  };

  const rotateBy = (dir: -1 | 1) => {
    const count = Math.max(1, filteredProjects.length);
    setOrbitAngle((prev) => prev + dir * ((Math.PI * 2) / count));
  };

  const isMobile = viewportWidth < 768;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1024;
  const radiusX = isMobile
    ? Math.min(viewportWidth * 0.31, 126)
    : isTablet
    ? 230
    : 320;
  const radiusY = isMobile ? 132 : isTablet ? 175 : 210;
  const circleSize = isMobile ? 116 : isTablet ? 148 : 168;

  const activeRepoMeta = showcaseState?.project.githubUrl
    ? repoMap[showcaseState.project.githubUrl.toLowerCase()]
    : undefined;

  return (
    <section
      id="work"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-cyan-400">
              REVOLUTIONARY CIRCULAR SHOWCASE
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F4F7FF] sm:text-5xl">
              Orbital{" "}
              <span className="italic text-[#104A9C] dark:text-cyan-300">
                Project Constellation
              </span>
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-[#0C2146]/70 dark:text-slate-300">
              {isFinePointer
                ? "Hover or click any floating project circle to expand into a fullscreen AI engineering showcase with live GitHub repository links."
                : "Tap any floating project circle to expand into the fullscreen showcase and open its GitHub repository."}
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            02
          </span>
        </div>

        {/* Smart Project Filtering Pills & Orbit Controls */}
        <div className="mt-8 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {SMART_FILTERS.map((tag) => {
              const active = activeFilter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveFilter(tag)}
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

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => rotateBy(-1)}
              aria-label="Rotate orbit counter-clockwise"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0C2146]/15 bg-white text-[#0C2146] transition-colors hover:border-[#104A9C] dark:border-white/15 dark:bg-[#0D162B] dark:text-slate-200 dark:hover:border-cyan-400 cursor-pointer"
            >
              <ArrowLeft size={13} />
            </button>

            {!prefersReduced && (
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0C2146]/15 bg-white px-3 py-1.5 font-mono text-[10px] font-medium text-[#0C2146] transition-colors hover:border-[#104A9C] dark:border-white/15 dark:bg-[#0D162B] dark:text-slate-200 dark:hover:border-cyan-400 cursor-pointer"
              >
                {isPlaying ? <Pause size={11} /> : <Play size={11} />}
                <span>
                  {isPlaying && hoveredPodId === null ? "ORBITING" : "PAUSED"}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => rotateBy(1)}
              aria-label="Rotate orbit clockwise"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0C2146]/15 bg-white text-[#0C2146] transition-colors hover:border-[#104A9C] dark:border-white/15 dark:bg-[#0D162B] dark:text-slate-200 dark:hover:border-cyan-400 cursor-pointer"
            >
              <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* Circular Orbital Composition */}
        {filteredProjects.length === 0 ? (
          <div className="arch-card my-8 rounded-[28px] p-10 text-center">
            <Orbit
              size={30}
              className="mx-auto text-[#104A9C] dark:text-cyan-400"
            />
            <h3 className="font-serif-display mt-3 text-2xl text-[#0C2146] dark:text-[#F4F7FF]">
              Deep Learning Builds In Progress
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#0C2146]/70 dark:text-slate-300">
              Currently applying Neural Networks, MLP, TensorFlow, and Keras in
              learning labs before publishing standalone DL repositories. Select{" "}
              <button
                type="button"
                onClick={() => setActiveFilter("ML")}
                className="font-semibold text-[#104A9C] underline dark:text-cyan-300 cursor-pointer"
              >
                ML
              </button>{" "}
              or{" "}
              <button
                type="button"
                onClick={() => setActiveFilter("All")}
                className="font-semibold text-[#104A9C] underline dark:text-cyan-300 cursor-pointer"
              >
                All
              </button>{" "}
              to explore deployed project circles.
            </p>
          </div>
        ) : (
          <div className="relative flex min-h-[470px] w-full items-center justify-center overflow-hidden rounded-[30px] border border-[#0C2146]/10 bg-white/75 px-3 py-8 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#080D1B]/90 sm:min-h-[600px]">
            {/* Futuristic Radial Ambient Atmosphere */}
            <div
              aria-hidden="true"
              className="animate-orbit-pulse pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/12"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-violet-500/10 blur-3xl"
            />

            {/* Concentric Orbit Path Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border border-dashed border-[#104A9C]/25 dark:border-cyan-400/25"
              style={{ width: radiusX * 2, height: radiusY * 2 }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border border-[#0C2146]/10 dark:border-white/10"
              style={{ width: radiusX * 1.38, height: radiusY * 1.38 }}
            />

            {/* Central Orbital Core HUD */}
            <div
              className={`relative z-10 flex flex-col items-center justify-center rounded-full border border-[#104A9C]/20 bg-white/95 p-5 text-center shadow-xl backdrop-blur-md transition-all duration-300 dark:border-cyan-400/25 dark:bg-[#0B1222]/95 ${
                hoveredPodId
                  ? "opacity-45 scale-95"
                  : "opacity-100 scale-100"
              } ${isMobile ? "h-36 w-36" : "h-48 w-48"}`}
            >
              <Orbit
                size={isMobile ? 20 : 24}
                className="text-[#104A9C] dark:text-cyan-300"
              />
              <span className="mt-2 font-mono text-[9px] font-semibold tracking-[0.2em] text-[#104A9C] uppercase dark:text-cyan-400">
                {activeFilter} · {filteredProjects.length} BUILDS
              </span>
              <p className="font-serif-display mt-1 text-lg leading-tight text-[#0C2146] dark:text-[#F4F7FF] sm:text-xl">
                Hover or Tap Circle
              </p>
              <span className="mt-1.5 font-mono text-[9px] text-[#0C2146]/60 dark:text-slate-400">
                Fullscreen Showcase
              </span>
            </div>

            {/* Floating Circular Project Nodes */}
            {filteredProjects.map((project, idx) => {
              const count = filteredProjects.length;
              const theta =
                orbitAngle + (idx / count) * Math.PI * 2 - Math.PI / 2;
              const x = Math.round(Math.cos(theta) * radiusX);
              const y = Math.round(Math.sin(theta) * radiusY);
              const isSelfHovered = hoveredPodId === project.id;
              const anyHovered = hoveredPodId !== null;

              const scaleVal = isSelfHovered
                ? 1.12
                : anyHovered
                ? 0.86
                : 1;
              const opacityVal = isSelfHovered ? 1 : anyHovered ? 0.36 : 1;

              return (
                <div
                  key={project.id}
                  style={{
                    width: circleSize,
                    height: circleSize,
                    transform: `translate3d(${x}px, ${y}px, 0) scale(${scaleVal})`,
                    opacity: opacityVal,
                    zIndex: isSelfHovered ? 30 : 20,
                    transition:
                      "transform 260ms cubic-bezier(0.22,1,0.36,1), opacity 220ms ease",
                  }}
                  className="absolute"
                >
                  <button
                    type="button"
                    data-cursor-label="VIEW"
                    onMouseEnter={() => handleCircleMouseEnter(project)}
                    onMouseLeave={handleCircleMouseLeave}
                    onClick={() => handleCircleClick(project)}
                    aria-label={`Inspect ${project.title} in fullscreen project showcase`}
                    style={{
                      borderColor: isSelfHovered
                        ? project.accentHex
                        : undefined,
                      boxShadow: isSelfHovered
                        ? `0 0 36px -6px ${project.accentHex}88`
                        : undefined,
                    }}
                    className="group relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-full border-2 border-[#0C2146]/15 bg-[#060B18] p-2 text-center shadow-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 dark:border-white/15 cursor-pointer"
                  >
                    {/* Top Category Dot */}
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: project.accentHex }}
                      className="relative z-10 mt-1 h-1.5 w-6 rounded-full opacity-90"
                    />

                    {/* Circular Thumbnail Graphic */}
                    <div className="relative z-0 h-[56%] w-[86%] overflow-hidden rounded-full opacity-90 transition-transform duration-300 group-hover:scale-105">
                      <ProjectVisualPreview type={project.previewType} compact />
                    </div>

                    {/* Circular Title Badge */}
                    <div className="relative z-10 mb-1.5 w-full px-1.5">
                      <p className="truncate text-[11px] font-semibold text-white sm:text-xs">
                        {project.title}
                      </p>
                      <p
                        style={{ color: project.accentHex }}
                        className="truncate font-mono text-[9px] uppercase"
                      >
                        {project.category}
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Accessible Quick Index Bar + GitHub Repo Integration Drawer Toggle */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {filteredProjects.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleCircleClick(p)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0C2146]/12 bg-white/80 px-3 py-1.5 font-mono text-[11px] text-[#0C2146] transition-colors hover:border-[#104A9C] hover:text-[#104A9C] dark:border-white/10 dark:bg-[#0D162B] dark:text-slate-300 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300 cursor-pointer"
              >
                <span
                  style={{ backgroundColor: p.accentHex }}
                  className="h-1.5 w-1.5 rounded-full"
                />
                <span>{p.title}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowRepoStrip((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-[#0C2146]/15 bg-white/85 px-4 py-2 font-mono text-[11px] font-medium text-[#0C2146] transition-colors hover:border-[#104A9C] dark:border-white/15 dark:bg-[#0D162B] dark:text-cyan-300 dark:hover:border-cyan-400 cursor-pointer"
          >
            <FolderGit2 size={14} />
            <span>
              {showRepoStrip ? "Hide GitHub Feed" : "GitHub Repository Feed"}
            </span>
          </button>
        </div>

        {/* Live GitHub Repository Integration Panel */}
        <AnimatePresence>
          {showRepoStrip && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-6 rounded-[24px] border border-[#0C2146]/10 bg-white/80 p-6 dark:border-white/10 dark:bg-[#0B1222]/85">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#104A9C] uppercase dark:text-cyan-300">
                    <GitHubIcon size={15} />
                    <span>@manasgoyal99 · Portfolio Repositories</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#0C2146]/60 dark:text-slate-400">
                    {Object.keys(repoMap).length > 0
                      ? `Live GitHub metadata synced (${Object.keys(repoMap).length} public repos)`
                      : "Verified repository links"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {PROJECTS.map((project) => {
                    const meta = project.githubUrl
                      ? repoMap[project.githubUrl.toLowerCase()]
                      : undefined;
                    return (
                      <a
                        key={project.id}
                        href={project.githubUrl ?? "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="arch-card group flex flex-col justify-between rounded-2xl p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-mono text-xs font-semibold text-[#104A9C] dark:text-cyan-300">
                              {project.title}
                            </span>
                            <ArrowUpRight
                              size={13}
                              className="shrink-0 text-slate-400 group-hover:text-cyan-400"
                            />
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-xs text-[#0C2146]/70 dark:text-slate-400">
                            {meta?.description ?? project.subtitle}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-[#0C2146]/10 pt-2.5 font-mono text-[10px] text-[#0C2146]/60 dark:border-white/10 dark:text-slate-400">
                          <span>{meta?.language ?? "Python"}</span>
                          <span className="inline-flex items-center gap-2">
                            {meta && (
                              <span className="inline-flex items-center gap-1">
                                <Star size={10} />
                                {meta.stargazers_count}
                              </span>
                            )}
                            {meta?.pushed_at && (
                              <span className="inline-flex items-center gap-1">
                                <Calendar size={10} />
                                {new Date(meta.pushed_at).toLocaleDateString()}
                              </span>
                            )}
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fullscreen Cinematic Project Showcase Overlay */}
      <AnimatePresence>
        {showcaseState && (
          <motion.div
            key="fullscreen-project-showcase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeShowcase}
            role="dialog"
            aria-modal="true"
            aria-label={`${showcaseState.project.title} Fullscreen Showcase`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040711]/88 p-4 backdrop-blur-2xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              onMouseLeave={() => {
                // If opened via hover, gracefully return to circular orbit when cursor moves off the showcase frame
                if (showcaseState.openedByHover && canHoverCloseRef.current) {
                  closeShowcase();
                }
              }}
              className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#0A1020] p-6 text-[#F4F7FF] shadow-[0_32px_90px_rgba(0,0,0,0.9)] sm:p-10"
            >
              {/* Top Showcase Header & Close Button */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <span
                    style={{ backgroundColor: showcaseState.project.accentHex }}
                    className="h-3 w-3 rounded-full shadow-[0_0_12px_currentColor]"
                  />
                  <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                    {showcaseState.project.category} · {showcaseState.project.status}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const list = filteredProjects.length
                        ? filteredProjects
                        : PROJECTS;
                      const idx = list.findIndex(
                        (p) => p.id === showcaseState.project.id
                      );
                      setShowcaseState({
                        project: list[(idx - 1 + list.length) % list.length],
                        openedByHover: false,
                      });
                    }}
                    aria-label="Previous project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-cyan-400 cursor-pointer"
                  >
                    <ArrowLeft size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const list = filteredProjects.length
                        ? filteredProjects
                        : PROJECTS;
                      const idx = list.findIndex(
                        (p) => p.id === showcaseState.project.id
                      );
                      setShowcaseState({
                        project: list[(idx + 1) % list.length],
                        openedByHover: false,
                      });
                    }}
                    aria-label="Next project"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-cyan-400 cursor-pointer"
                  >
                    <ArrowRight size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={closeShowcase}
                    aria-label="Close fullscreen showcase"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs text-white transition-colors hover:border-cyan-400 hover:bg-cyan-400 hover:text-[#060913] cursor-pointer"
                  >
                    <X size={14} />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              {/* Main Content Split */}
              <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left Visual Stage */}
                <div className="lg:col-span-6">
                  <ProjectVisualPreview
                    type={showcaseState.project.previewType}
                    tall
                  />

                  <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    {showcaseState.project.highlights.map((h) => (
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

                  {/* Problem Solved Card */}
                  <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4">
                    <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                      <Lightbulb size={13} />
                      <span>PROBLEM IT SOLVES</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {showcaseState.project.problemSolved}
                    </p>
                  </div>
                </div>

                {/* Right Project Intelligence */}
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <h3 className="font-serif-display text-3xl text-white sm:text-5xl">
                      {showcaseState.project.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-cyan-300">
                      {showcaseState.project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {showcaseState.project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-6">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        TECHNOLOGIES USED
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {showcaseState.project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-cyan-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Features */}
                    <div className="mt-6">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        KEY FEATURES
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {showcaseState.project.features.map((feat) => (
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

                  {/* Action Buttons */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      {showcaseState.project.githubUrl && (
                        <a
                          href={showcaseState.project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3 text-xs font-semibold text-[#060913] transition-opacity hover:opacity-90"
                        >
                          <GitHubIcon size={15} />
                          <span>Open GitHub Repository</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}

                      {showcaseState.project.demoUrl && (
                        <a
                          href={showcaseState.project.demoUrl}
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
                      {activeRepoMeta
                        ? `${activeRepoMeta.language ?? "Python"} · ${activeRepoMeta.stargazers_count} stars`
                        : showcaseState.project.statusNote}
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
