"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  FileText,
  Mail,
  MapPin,
  Pause,
  Play,
  SkipForward,
  Sparkles,
} from "lucide-react";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

interface PageLoaderProps {
  visible: boolean;
  onClose: () => void;
  onOpenResume?: () => void;
}

const INTRO_DURATION_MS = 7200;

export function PageLoader({
  visible,
  onClose,
  onOpenResume,
}: PageLoaderProps) {
  const prefersReduced = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: -6 });
  const [hoveredHex, setHoveredHex] = useState<string | null>(null);

  // Reset timeline cleanly whenever intro opens
  useEffect(() => {
    if (!visible) return;

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;
    let didAutoFlip = false;

    const tick = (now: number) => {
      const dt = now - last;
      last = now;

      if (isPlaying && !prefersReduced) {
        elapsed += dt;
        const pct = Math.min(elapsed / INTRO_DURATION_MS, 1);
        setProgress(pct);

        // Dramatic mid-sequence 360 metallic spin inspired by Pinterest Ref 2 (at ~58%)
        if (pct > 0.56 && !didAutoFlip) {
          didAutoFlip = true;
          setIsFlipped((prev) => !prev);
        }

        if (pct >= 1) {
          onClose();
          return;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, isPlaying, prefersReduced, onClose]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, onClose]);

  const handlePassMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.round(-py * 18),
      ry: Math.round(px * 24),
    });
  };

  const resetPassTilt = () => setTilt({ rx: 0, ry: -6 });

  const introProjects = PROJECTS.slice(0, 4);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cinematic-digital-pass-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Manas Goyal Cinematic Portfolio Intro"
          className="fixed inset-0 z-[80] flex flex-col justify-between overflow-y-auto bg-[#04060D] px-4 py-5 text-white sm:px-8 sm:py-6"
        >
          {/* Ambient Blue / Purple / Cyan Mesh Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 overflow-hidden"
          >
            <div
              className="absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full opacity-30 blur-[120px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(59,130,246,0.55) 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute -right-24 -bottom-24 h-[460px] w-[460px] rounded-full opacity-30 blur-[120px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(139,92,246,0.55) 0%, transparent 70%)",
              }}
            />
          </div>

          {/* Top Controls Bar */}
          <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-300 uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>CINEMATIC INTRO · DIGITAL PASS</span>
            </div>

            <div className="flex items-center gap-2">
              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? "Pause intro sequence" : "Play intro sequence"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 cursor-pointer"
                >
                  {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                  <span>{isPlaying ? "Pause" : "Play"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white text-[#04060D] px-4 py-1.5 font-mono text-[11px] font-semibold transition-transform hover:scale-[1.03] cursor-pointer"
              >
                <span>Skip Intro</span>
                <SkipForward size={12} />
              </button>
            </div>
          </div>

          {/* Center 3-Column Obsidian Bento Showcase (Reference 2 Composition) */}
          <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 gap-4 py-5 lg:grid-cols-12 lg:gap-5">
            {/* LEFT COLUMN: Identity, Role Tags, Location & Entry CTAs */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between gap-4 lg:col-span-4"
            >
              <div className="rounded-[24px] border border-white/10 bg-[#0B0E18]/90 p-6 backdrop-blur-xl">
                <span className="font-mono text-xs text-slate-400">
                  {PERSONAL_INFO.handle}
                </span>
                <h1 className="mt-3 text-3xl leading-[1.05] font-bold tracking-tight text-white sm:text-4xl">
                  Hello!
                  <span className="block bg-gradient-to-r from-white via-sky-200 to-violet-300 bg-clip-text text-transparent">
                    I&apos;m Manas
                  </span>
                </h1>

                <p className="mt-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  <strong className="font-semibold text-white">
                    AI/ML Developer
                  </strong>{" "}
                  | Python Developer | Aspiring GenAI Engineer focused on
                  machine learning models, neural pipelines, and practical AI
                  applications.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {[
                    "Python",
                    "Machine Learning",
                    "Deep Learning",
                    "GenAI",
                    "LangChain",
                    "TensorFlow",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Location Radar Card + CTA Pills */}
              <div className="rounded-[24px] border border-white/10 bg-[#0B0E18]/90 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
                      <MapPin size={12} className="text-sky-400" />
                      <span>{PERSONAL_INFO.location}</span>
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                      Haryana · Open to AI/ML Roles
                    </p>
                  </div>
                  <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/15">
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#04060D] transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    <span>Enter Portfolio</span>
                    <ArrowRight size={14} />
                  </button>

                  {onOpenResume && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenResume();
                      }}
                      aria-label="Preview Resume"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-xs font-semibold text-white transition-colors hover:border-cyan-400 cursor-pointer"
                    >
                      CV
                    </button>
                  )}
                </div>
              </div>
            </motion.div>

            {/* CENTER COLUMN: 3D Hanging & Spinning Digital ID Pass with Manas's Real Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              onMouseMove={handlePassMove}
              onMouseLeave={resetPassTilt}
              onClick={() => setIsFlipped((prev) => !prev)}
              className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-[26px] border border-white/10 bg-[#080B14]/95 p-6 lg:col-span-4 lg:min-h-[470px] cursor-pointer"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
                perspective: "1100px",
              }}
            >
              {/* Subtle Blue/Violet Spotlight Behind Pass */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-72 w-72 rounded-full opacity-45 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(139,92,246,0.35) 55%, transparent 75%)",
                }}
              />

              {/* Lanyard Strap + Clasp */}
              <div
                aria-hidden="true"
                className="relative z-10 flex flex-col items-center"
              >
                <div className="h-7 w-7 rounded-t-lg border-x border-t border-white/20 bg-gradient-to-b from-slate-700/80 to-slate-900" />
                <div className="h-3 w-10 rounded-full border border-white/25 bg-slate-800 shadow-md" />
              </div>

              {/* 3D Animated Digital Pass Card */}
              <motion.div
                animate={{
                  rotateX: tilt.rx,
                  rotateY: tilt.ry + (isFlipped ? 360 : 0),
                }}
                transition={{
                  rotateX: { type: "spring", stiffness: 180, damping: 18 },
                  rotateY: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                }}
                className="relative z-10 -mt-1 w-[235px] overflow-hidden rounded-[22px] border border-white/25 bg-gradient-to-br from-[#1B2542] via-[#10162B] to-[#080B14] p-3 shadow-[0_28px_70px_rgba(0,0,0,0.85)] sm:w-[255px]"
              >
                {/* Metallic Holographic Sheen Header */}
                <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-sky-500/25 via-indigo-500/20 to-violet-500/25 px-3 py-2">
                  <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-white">
                    MANAS.AI
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[9px] text-cyan-200">
                    VERIFIED
                  </span>
                </div>

                {/* Real Untouched Suit Portrait Frame */}
                <div className="relative mt-2.5 h-[225px] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0C1222]">
                  <Image
                    src={PERSONAL_INFO.passImage}
                    alt="Manas Goyal portrait pass"
                    fill
                    priority
                    unoptimized
                    sizes="260px"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14]/70 via-transparent to-transparent"
                  />
                  <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-end justify-between">
                    <div>
                      <p className="text-xs font-bold tracking-tight text-white">
                        {PERSONAL_INFO.name}
                      </p>
                      <p className="font-mono text-[9px] text-cyan-300 uppercase">
                        AI / ML Developer
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <p className="relative z-10 mt-4 text-center font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                Digital Pass · Move or Click to Flip
              </p>
            </motion.div>

            {/* RIGHT COLUMN: Hexagon Social Hub & Featured Projects */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between gap-4 lg:col-span-4"
            >
              {/* Top: Hexagon Social / Core Grid */}
              <div className="rounded-[24px] border border-white/10 bg-[#0B0E18]/90 p-5 backdrop-blur-xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                    CONNECT &amp; PROFILES
                  </span>
                  <span className="font-mono text-[10px] text-cyan-300">
                    {hoveredHex ?? "Hover Node"}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHoveredHex("GitHub")}
                    onMouseLeave={() => setHoveredHex(null)}
                    className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition-all hover:scale-105 hover:border-cyan-400/60 hover:bg-white/[0.08]"
                  >
                    <GitHubIcon size={17} />
                    <span className="font-mono text-[9px]">GitHub</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHoveredHex("LinkedIn")}
                    onMouseLeave={() => setHoveredHex(null)}
                    className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition-all hover:scale-105 hover:border-sky-400/60 hover:bg-white/[0.08]"
                  >
                    <LinkedInIcon size={17} />
                    <span className="font-mono text-[9px]">LinkedIn</span>
                  </a>

                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    onMouseEnter={() => setHoveredHex("Email")}
                    onMouseLeave={() => setHoveredHex(null)}
                    className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition-all hover:scale-105 hover:border-violet-400/60 hover:bg-white/[0.08]"
                  >
                    <Mail size={16} />
                    <span className="font-mono text-[9px]">Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={onClose}
                    onMouseEnter={() => setHoveredHex("ML Pipeline")}
                    onMouseLeave={() => setHoveredHex(null)}
                    className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition-all hover:scale-105 hover:border-cyan-400/60 cursor-pointer"
                  >
                    <Cpu size={16} className="text-sky-400" />
                    <span className="font-mono text-[9px]">AI / ML</span>
                  </button>

                  {/* Center Glow AI Orb */}
                  <button
                    type="button"
                    onClick={onClose}
                    onMouseEnter={() => setHoveredHex("Enter Portfolio")}
                    onMouseLeave={() => setHoveredHex(null)}
                    aria-label="Enter Main Portfolio"
                    className="flex h-16 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-sky-500/25 via-indigo-500/25 to-violet-500/25 shadow-inner transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Sparkles size={20} className="text-cyan-300" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenResume?.();
                    }}
                    onMouseEnter={() => setHoveredHex("Resume / CV")}
                    onMouseLeave={() => setHoveredHex(null)}
                    className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition-all hover:scale-105 hover:border-violet-400/60 cursor-pointer"
                  >
                    <FileText size={16} className="text-violet-300" />
                    <span className="font-mono text-[9px]">Resume</span>
                  </button>
                </div>
              </div>

              {/* Bottom: Featured Projects List */}
              <div className="rounded-[24px] border border-white/10 bg-[#0B0E18]/90 p-5 backdrop-blur-xl">
                <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                  FEATURED PROJECTS
                </p>

                <div className="space-y-2">
                  {introProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={onClose}
                      className="flex w-full items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-2.5 text-left transition-colors hover:border-cyan-400/40 hover:bg-white/[0.07] cursor-pointer"
                    >
                      <span
                        style={{ backgroundColor: proj.accentHex }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-[#04060D]"
                      >
                        {proj.title.slice(0, 2).toUpperCase()}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-white">
                          {proj.title}
                        </p>
                        <p className="truncate text-[10px] text-slate-400">
                          {proj.subtitle}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Cinematic Progress Sweep */}
          <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center gap-4">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                style={{ width: `${Math.round(progress * 100)}%` }}
                className="h-full bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 transition-[width] duration-75"
              />
            </div>
            <span className="font-mono text-[10px] text-slate-400">
              {prefersReduced
                ? "REDUCED MOTION"
                : `${Math.round(progress * 100)}%`}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
