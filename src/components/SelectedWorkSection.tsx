"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  ExternalLink,
  Maximize2,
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
  size = "card",
}: {
  type: ProjectItem["previewType"];
  accentHex: string;
  size?: "mini" | "card" | "modal";
}) {
  const heightClass =
    size === "mini"
      ? "h-14 rounded-lg"
      : size === "modal"
      ? "h-64 rounded-2xl sm:h-76"
      : "h-44 rounded-2xl sm:h-48";

  return (
    <div
      className={`relative w-full overflow-hidden border border-white/10 bg-[#050814] ${heightClass}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 35%, ${accentHex}2E 0%, rgba(10,16,36,0.75) 60%, #050814 100%)`,
        }}
      />

      <div
        className={`relative z-10 flex h-full w-full flex-col justify-between ${
          size === "mini" ? "p-2" : "p-4 sm:p-5"
        }`}
      >
        {type === "stock" && (
          <>
            {size !== "mini" && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
                <span>YAHOO FINANCE</span>
                <span className="text-blue-300">SCIKIT-LEARN</span>
              </div>
            )}
            <svg
              viewBox="0 0 260 95"
              className={`my-auto w-full ${size === "mini" ? "h-9" : "h-24"}`}
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 76 L42 58 L76 64 L112 40 L146 46 L182 24 L210 30"
                stroke="#60A5FA"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M210 30 L234 16 L254 10"
                stroke="#A78BFA"
                strokeWidth="3"
                strokeDasharray="5 4"
                strokeLinecap="round"
              />
            </svg>
            {size !== "mini" && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
                <span>MARKET FORECAST</span>
                <span className="text-blue-300">STREAMLIT</span>
              </div>
            )}
          </>
        )}

        {type === "house" && (
          <>
            {size !== "mini" && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
                <span>MLP NEURAL NET</span>
                <span className="text-indigo-300">TENSORFLOW</span>
              </div>
            )}
            <div
              className={`my-auto grid grid-cols-6 items-end gap-1.5 ${
                size === "mini" ? "h-9" : "h-24 px-2"
              }`}
            >
              {[38, 52, 68, 76, 88, 96].map((h, i) => (
                <div
                  key={i}
                  className={`w-full rounded-t ${
                    i === 5
                      ? "bg-gradient-to-t from-blue-500 to-indigo-300"
                      : "bg-blue-500/45"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            {size !== "mini" && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
                <span>PROPERTY VALUATION</span>
                <span className="text-indigo-300">PYTHON</span>
              </div>
            )}
          </>
        )}

        {type === "student" && (
          <>
            {size !== "mini" && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
                <span>ML PREDICTION</span>
                <span className="text-violet-300">SCIKIT-LEARN</span>
              </div>
            )}
            <div className="my-auto space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-2">
              {size !== "mini" && (
                <div className="flex items-center justify-between text-xs text-slate-200">
                  <span>Outcome Predictor</span>
                  <span className="font-mono text-[10px] text-blue-300">
                    PASS / FAIL
                  </span>
                </div>
              )}
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
              </div>
            </div>
            {size !== "mini" && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
                <span>ACADEMIC INDICATORS</span>
                <span className="text-violet-300">STREAMLIT</span>
              </div>
            )}
          </>
        )}

        {type === "mediqueue" && (
          <>
            {size !== "mini" && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
                <span>MEDIQUEUE</span>
                <span className="text-sky-300">FLASK</span>
              </div>
            )}
            <div className="my-auto space-y-1">
              {[
                { label: size === "mini" ? "#01 Active" : "Token #01 · Consultation", ok: true },
                { label: size === "mini" ? "#02 Queue" : "Token #02 · Diagnostics", ok: false },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[9px] text-slate-200"
                >
                  <span className="truncate">{row.label}</span>
                  <span className={row.ok ? "text-sky-300" : "text-slate-500"}>●</span>
                </div>
              ))}
            </div>
            {size !== "mini" && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
                <span>HOSPITAL WORKFLOW</span>
                <span className="text-sky-300">HTML · CSS</span>
              </div>
            )}
          </>
        )}

        {type === "voice" && (
          <>
            {size !== "mini" && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
                <span>EDGE TTS</span>
                <span className="text-cyan-300">FLASK · JS</span>
              </div>
            )}
            <div
              className={`my-auto flex items-center justify-center gap-1 ${
                size === "mini" ? "h-9" : "h-20"
              }`}
            >
              {[30, 56, 86, 46, 98, 62, 88, 40, 74].map((h, i) => (
                <span
                  key={i}
                  className={`w-1.5 rounded-full ${
                    i % 2 === 0
                      ? "bg-gradient-to-t from-sky-500 to-cyan-300"
                      : "bg-gradient-to-t from-violet-500 to-indigo-300"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            {size !== "mini" && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
                <span>TRANSLATE &amp; SPEECH</span>
                <span className="text-cyan-300">AUDIO UI</span>
              </div>
            )}
          </>
        )}

        {type === "hotel" && (
          <>
            {size !== "mini" && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
                <span>FIVE STAR HOTEL</span>
                <span className="text-blue-300">SQLITE</span>
              </div>
            )}
            <div className="my-auto grid grid-cols-2 gap-1.5">
              <div className="rounded border border-white/10 bg-white/[0.04] p-1.5 text-center font-mono text-[9px] text-slate-200">
                SUITES
              </div>
              <div className="rounded border border-white/10 bg-white/[0.04] p-1.5 text-center font-mono text-[9px] text-blue-300">
                12% GST
              </div>
            </div>
            {size !== "mini" && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
                <span>HOTEL MANAGEMENT</span>
                <span className="text-blue-300">PYTHON FLASK</span>
              </div>
            )}
          </>
        )}

        {type === "medihistory" && (
          <>
            {size !== "mini" && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
                <span>HEALTHCARE AI</span>
                <span className="text-purple-300">COMING SOON</span>
              </div>
            )}
            <div className="my-auto flex items-center justify-center">
              <Activity size={size === "mini" ? 18 : 26} className="text-purple-300" />
            </div>
            {size !== "mini" && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
                <span>IN PROGRESS</span>
                <span className="text-purple-300">GENAI</span>
              </div>
            )}
          </>
        )}

        {type === "insurance" && (
          <>
            {size !== "mini" && (
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-300">
                <span>ML ESTIMATOR</span>
                <span className="text-sky-300">COMING SOON</span>
              </div>
            )}
            <div className="my-auto flex items-center justify-center">
              <ShieldCheck size={size === "mini" ? 18 : 26} className="text-sky-300" />
            </div>
            {size !== "mini" && (
              <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-slate-400">
                <span>IN PROGRESS</span>
                <span className="text-sky-300">PYTHON ML</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function SelectedWorkSection() {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useIsFinePointer();

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [boxExpanded, setBoxExpanded] = useState<{
    openedByHover: boolean;
  } | null>(null);
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const hoverOpenTimerRef = useRef<number | null>(null);
  const canHoverCloseRef = useRef(false);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.round(-py * 14),
      ry: Math.round(px * 20),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const openFullscreenBox = useCallback((byHover: boolean) => {
    if (hoverOpenTimerRef.current) {
      window.clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }
    setBoxExpanded({ openedByHover: byHover });
  }, []);

  const closeFullscreenBox = useCallback(() => {
    if (hoverOpenTimerRef.current) {
      window.clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }
    setBoxExpanded(null);
    setSelectedProject(null);
  }, []);

  useEffect(() => {
    canHoverCloseRef.current = false;
    if (!boxExpanded) return;

    const settleId = window.setTimeout(() => {
      canHoverCloseRef.current = true;
    }, 450);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedProject) setSelectedProject(null);
        else closeFullscreenBox();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(settleId);
      window.removeEventListener("keydown", onKey);
    };
  }, [boxExpanded, selectedProject, closeFullscreenBox]);

  useEffect(() => {
    return () => {
      if (hoverOpenTimerRef.current) window.clearTimeout(hoverOpenTimerRef.current);
    };
  }, []);

  const handleHoloBoxEnter = () => {
    if (!isFinePointer || prefersReduced) return;
    if (hoverOpenTimerRef.current) window.clearTimeout(hoverOpenTimerRef.current);
    hoverOpenTimerRef.current = window.setTimeout(() => {
      openFullscreenBox(true);
    }, 180);
  };

  const handleHoloBoxLeave = () => {
    if (hoverOpenTimerRef.current) {
      window.clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }
  };

  return (
    <section
      id="work"
      className="relative border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Section Header */}
        <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-8">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-blue-400 uppercase">
              FEATURED PROJECTS
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-white sm:text-5xl">
              My{" "}
              <span className="italic text-blue-400">Projects</span>
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              {isFinePointer
                ? "Move cursor across to tilt in 3D · Hover over the glowing blue box above my hand to open fullscreen projects"
                : "Tap the glowing blue box above my hand to explore all projects"}
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            02
          </span>
        </div>

        {/* Centerpiece Hand-Held Blue Hologram Portrait Card with 3D Pointer Tilt */}
        <div
          className="mt-10 flex flex-col items-center"
          style={{ perspective: "1200px" }}
        >
          <motion.div
            onMouseMove={handleStageMouseMove}
            onMouseLeave={resetTilt}
            animate={{
              rotateX: tilt.rx,
              rotateY: tilt.ry,
            }}
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
            className="relative aspect-[4/5] w-full max-w-[540px] overflow-hidden rounded-[28px] border border-white/15 bg-[#060A15] shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
          >
            {/* Uploaded Real Portrait Holding Glowing Blue Box */}
            <Image
              src="/images/manas-projects-holo.jpg"
              alt="Manas Goyal holding glowing blue holographic project display"
              fill
              unoptimized
              quality={100}
              sizes="(max-width: 640px) 100vw, 540px"
              className="object-cover object-top select-none"
            />

            {/* Interactive Auto-Moving Real Projects Overlay aligned directly inside the blue glowing box above his hand */}
            <div
              onMouseEnter={handleHoloBoxEnter}
              onMouseLeave={handleHoloBoxLeave}
              onClick={() => openFullscreenBox(false)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openFullscreenBox(false);
                }
              }}
              aria-label="Hover or click to expand all projects fullscreen"
              className="group absolute top-[28.5%] right-[18.5%] bottom-[27%] left-[21.5%] flex flex-col justify-between overflow-hidden rounded-[18px] border border-cyan-300/75 bg-[#040E22]/92 p-2.5 text-white shadow-[0_0_28px_rgba(56,189,248,0.45)] backdrop-blur-md transition-colors hover:border-cyan-200 cursor-pointer sm:p-3.5"
              style={{
                transform: "perspective(800px) rotateY(4deg) rotateZ(-1.2deg)",
              }}
            >
              {/* Box Header */}
              <div className="flex items-center justify-between gap-2 border-b border-cyan-400/20 pb-1.5">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-white sm:text-xs">
                    MY PROJECTS
                  </p>
                  <p className="font-mono text-[8px] text-cyan-300 uppercase">
                    {PROJECTS.length} AI / ML &amp; PYTHON BUILDS
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-400/15 px-2 py-0.5 font-mono text-[8px] text-cyan-200">
                  <Maximize2 size={9} />
                  <span>EXPAND</span>
                </span>
              </div>

              {/* Automatically Moving Horizontal Showcase Rows inside the Blue Box */}
              <div className="relative my-auto space-y-2 overflow-hidden py-1">
                <div className="animate-ticker flex gap-2">
                  {[...PROJECTS, ...PROJECTS].map((project, idx) => (
                    <div
                      key={`${project.id}-${idx}`}
                      className="w-[104px] shrink-0 rounded-xl border border-cyan-400/25 bg-[#081733]/90 p-1.5 sm:w-[126px] sm:p-2"
                    >
                      <ProjectVisualPreview
                        type={project.previewType}
                        accentHex={project.accentHex}
                        size="mini"
                      />
                      <p className="mt-1.5 truncate text-[9px] font-semibold text-white sm:text-[10px]">
                        {project.title}
                      </p>
                      <p className="truncate font-mono text-[7px] text-cyan-300">
                        {project.category}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Interactive Hint */}
              <div className="flex items-center justify-between border-t border-cyan-400/20 pt-1.5 font-mono text-[8px] text-cyan-200/90">
                <span>AUTO STREAMING</span>
                <span>{isFinePointer ? "HOVER FOR FULLSCREEN →" : "TAP FOR FULLSCREEN →"}</span>
              </div>
            </div>
          </motion.div>

          {/* Accessible fallback button directly underneath */}
          <button
            type="button"
            onClick={() => openFullscreenBox(false)}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-blue-400/35 bg-[#0A1124] px-5 py-2.5 font-mono text-xs font-medium text-blue-300 transition-colors hover:border-blue-400 hover:bg-blue-500 hover:text-white cursor-pointer"
          >
            <Maximize2 size={13} />
            <span>Open Fullscreen Projects Grid</span>
          </button>
        </div>
      </div>

      {/* FULLSCREEN PROJECTS OVERLAY — Covers Whole Viewport on Hover / Tap */}
      <AnimatePresence>
        {boxExpanded && (
          <motion.div
            key="fullscreen-projects-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Manas Goyal Fullscreen Projects"
            className="fixed inset-0 z-50 overflow-y-auto bg-[#040712]/96 p-4 backdrop-blur-2xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              onMouseLeave={() => {
                if (
                  boxExpanded.openedByHover &&
                  canHoverCloseRef.current &&
                  !selectedProject
                ) {
                  closeFullscreenBox();
                }
              }}
              className="mx-auto max-w-6xl rounded-[28px] border border-cyan-400/25 bg-[#070D1D] p-5 text-white shadow-[0_32px_100px_rgba(0,0,0,0.95)] sm:p-9"
            >
              {/* Fullscreen Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-cyan-300 uppercase">
                    MY PROJECTS · FULLSCREEN SHOWCASE
                  </span>
                  <h3 className="font-serif-display mt-1 text-3xl text-white sm:text-4xl">
                    Selected{" "}
                    <span className="italic text-blue-400">Builds</span>
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {CATEGORIES.map((cat) => {
                    const active = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveCategory(cat)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-blue-500 bg-blue-500 text-white"
                            : "border-white/15 bg-white/5 text-slate-300 hover:border-blue-400"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={closeFullscreenBox}
                    aria-label="Close fullscreen projects"
                    className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-mono text-xs font-semibold text-[#040712] transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    <X size={14} />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              {/* Crisp Fullscreen Grid of All Projects */}
              <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className="arch-card group flex flex-col justify-between rounded-[22px] p-5 text-left cursor-pointer"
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

                      <h4 className="font-serif-display mt-2 text-2xl leading-snug text-white transition-colors group-hover:text-cyan-300">
                        {project.title}
                      </h4>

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
                          className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200"
                        >
                          <GitHubIcon size={13} />
                          <span>GitHub</span>
                          <ArrowUpRight size={12} />
                        </a>
                      ) : (
                        <span className="text-slate-500">Coming Soon</span>
                      )}

                      <span className="inline-flex items-center gap-1 text-slate-300 group-hover:text-white">
                        <span>Details</span>
                        <ArrowRight size={12} />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Individual Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="single-project-detail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} Details`}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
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
                    onClick={() => setSelectedProject(null)}
                    aria-label="Back to projects grid"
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
