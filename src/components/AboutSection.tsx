"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  FileText,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

interface AboutSectionProps {
  onOpenResume?: () => void;
}

export function AboutSection({ onOpenResume }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: -6 });
  const [isFlipped, setIsFlipped] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const handlePassMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.round(-py * 16),
      ry: Math.round(px * 22),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: -6 });

  const highlightProjects = PROJECTS.slice(0, 4);

  return (
    <section
      id="about"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#104A9C] uppercase dark:text-blue-400">
              ABOUT ME
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-white sm:text-5xl">
              Identity &amp;{" "}
              <span className="italic text-[#104A9C] dark:text-blue-400">
                Digital Pass
              </span>
            </h2>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            01
          </span>
        </div>

        {/* 3-Column Dark Bento Showcase inspired by Pinterest Ref 3 (https://pin.it/4ysZard6c) */}
        <div className="mt-10 grid grid-cols-1 gap-5 rounded-[30px] border border-[#0C2146]/12 bg-[#070910] p-5 text-white shadow-2xl dark:border-white/10 sm:p-7 lg:grid-cols-12">
          {/* LEFT COLUMN: Intro, Role Pills, Location & CTAs */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="rounded-[24px] border border-white/10 bg-[#0D101B] p-6">
              <span className="font-mono text-xs text-slate-400">
                {PERSONAL_INFO.handle}
              </span>

              <h3 className="mt-3 text-3xl leading-[1.06] font-bold tracking-tight text-white sm:text-4xl">
                Hello!
                <span className="block bg-gradient-to-r from-white via-blue-200 to-violet-300 bg-clip-text text-transparent">
                  I&apos;m Manas
                </span>
              </h3>

              <p className="mt-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {PERSONAL_INFO.intro}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {["Python", "Machine Learning", "Deep Learning", "GenAI Developer"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-200"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-[#0D101B] p-5">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <MapPin size={12} className="text-blue-400" />
                    <span>{PERSONAL_INFO.location}</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                    Open to AI/ML Opportunities
                  </p>
                </div>
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/15">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)]" />
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <a
                  href="#contact"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#05060B] transition-transform hover:scale-[1.02]"
                >
                  <span>Contact me</span>
                  <ArrowRight size={14} />
                </a>

                {onOpenResume && (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    aria-label="Preview Resume"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-xs font-semibold text-white transition-colors hover:border-blue-400 cursor-pointer"
                  >
                    CV
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: 3D Hanging Lanyard "Digital Pass" starring Manas's untouched real portrait */}
          <div
            onMouseMove={handlePassMove}
            onMouseLeave={resetTilt}
            onClick={() => setIsFlipped((prev) => !prev)}
            className="relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-[26px] border border-white/10 bg-[#080B13] p-6 lg:col-span-4 cursor-pointer"
            style={{
              backgroundImage:
                "radial-gradient(rgba(148,163,184,0.14) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
              perspective: "1100px",
            }}
          >
            {/* Subtle Blue / Violet Studio Lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-72 w-72 rounded-full opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(59,130,246,0.45) 0%, rgba(139,92,246,0.35) 55%, transparent 75%)",
              }}
            />

            {/* Lanyard Clasp */}
            <div
              aria-hidden="true"
              className="relative z-10 flex flex-col items-center"
            >
              <div className="h-7 w-7 rounded-t-lg border-x border-t border-white/20 bg-gradient-to-b from-slate-700/80 to-slate-900" />
              <div className="h-3 w-10 rounded-full border border-white/25 bg-slate-800 shadow-md" />
            </div>

            {/* 3D Animated Digital Pass Badge */}
            <motion.div
              animate={{
                rotateX: tilt.rx,
                rotateY: tilt.ry + (isFlipped ? 360 : 0),
              }}
              transition={{
                rotateX: { type: "spring", stiffness: 180, damping: 18 },
                rotateY: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
              }}
              className="relative z-10 -mt-1 w-[240px] overflow-hidden rounded-[22px] border border-white/25 bg-gradient-to-br from-[#1C2642] via-[#10162B] to-[#080B14] p-3 shadow-[0_28px_70px_rgba(0,0,0,0.85)] sm:w-[260px]"
            >
              <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-blue-500/25 via-indigo-500/20 to-violet-500/25 px-3 py-2">
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-white">
                  MANAS GOYAL
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[9px] text-blue-200">
                  AI / ML
                </span>
              </div>

              <div className="relative mt-2.5 h-[238px] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0C1222]">
                <Image
                  src={PERSONAL_INFO.passImage}
                  alt="Manas Goyal portrait"
                  fill
                  unoptimized
                  sizes="260px"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14]/65 via-transparent to-transparent"
                />
                <div className="absolute right-2.5 bottom-2.5 left-2.5">
                  <p className="text-xs font-bold tracking-tight text-white">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="font-mono text-[9px] text-blue-300 uppercase">
                    AI/ML · Python · GenAI Developer
                  </p>
                </div>
              </div>
            </motion.div>

            <p className="relative z-10 mt-4 text-center font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
              Digital Pass · Click Card to Flip
            </p>
          </div>

          {/* RIGHT COLUMN: Social Grid & Latest Projects */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="rounded-[24px] border border-white/10 bg-[#0D101B] p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                  CONNECT
                </span>
                <span className="font-mono text-[10px] text-blue-300">
                  {hoveredNode ?? "Links"}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredNode("GitHub")}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition-transform hover:scale-105 hover:border-blue-400/60"
                >
                  <GitHubIcon size={17} />
                  <span className="font-mono text-[9px]">GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredNode("LinkedIn")}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition-transform hover:scale-105 hover:border-blue-400/60"
                >
                  <LinkedInIcon size={17} />
                  <span className="font-mono text-[9px]">LinkedIn</span>
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  onMouseEnter={() => setHoveredNode("Email")}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition-transform hover:scale-105 hover:border-violet-400/60"
                >
                  <Mail size={16} />
                  <span className="font-mono text-[9px]">Email</span>
                </a>

                <a
                  href="#work"
                  onMouseEnter={() => setHoveredNode("Projects")}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition-transform hover:scale-105 hover:border-blue-400/60"
                >
                  <Cpu size={16} className="text-blue-400" />
                  <span className="font-mono text-[9px]">Projects</span>
                </a>

                <a
                  href="#arsenal"
                  onMouseEnter={() => setHoveredNode("Skills")}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-slate-100 transition-transform hover:scale-105"
                >
                  <Sparkles size={17} className="text-blue-300" />
                  <span className="font-mono text-[9px]">Skills</span>
                </a>

                {onOpenResume && (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    onMouseEnter={() => setHoveredNode("Resume")}
                    onMouseLeave={() => setHoveredNode(null)}
                    className="flex h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition-transform hover:scale-105 hover:border-violet-400/60 cursor-pointer"
                  >
                    <FileText size={16} className="text-violet-300" />
                    <span className="font-mono text-[9px]">Resume</span>
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-[#0D101B] p-5">
              <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                RECENT BUILDS
              </p>

              <div className="space-y-2">
                {highlightProjects.map((proj) => (
                  <a
                    key={proj.id}
                    href="#work"
                    className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-2.5 transition-colors hover:border-blue-400/40 hover:bg-white/[0.07]"
                  >
                    <span
                      style={{ backgroundColor: proj.accentHex }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-[#05060B]"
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
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
