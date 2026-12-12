"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const MOSAIC_PIXELS = [
  { top: "10%", right: "10%", size: 12, color: "bg-sky-400/55", delay: 0.2 },
  { top: "16%", right: "18%", size: 10, color: "bg-zinc-200/45", delay: 0.45 },
  { top: "11%", right: "24%", size: 8, color: "bg-red-500/60", delay: 0.65 },
  { top: "24%", right: "8%", size: 9, color: "bg-zinc-400/35", delay: 0.3 },
  { bottom: "26%", left: "9%", size: 10, color: "bg-amber-400/55", delay: 0.5 },
  { bottom: "21%", left: "16%", size: 12, color: "bg-sky-400/45", delay: 0.7 },
  { bottom: "32%", left: "14%", size: 8, color: "bg-white/40", delay: 0.25 },
  { bottom: "19%", right: "14%", size: 9, color: "bg-zinc-300/35", delay: 0.55 },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Headline + CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-px w-7 bg-red-500/70" />
            <span className="font-mono text-[11px] tracking-[0.24em] text-zinc-400 uppercase">
              {PERSONAL_INFO.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-[2.65rem] font-bold leading-[1.03] tracking-[-0.03em] text-white sm:text-[3.75rem] xl:text-[4.45rem]"
          >
            I build intelligent
            <br />
            apps and AI tools
            <br />
            <span className="text-zinc-200">that solve problems.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            Aspiring AI &amp; Generative AI Developer crafting machine learning
            solutions, data analytics dashboards, and practical Python
            applications.
          </motion.p>

          {/* CTA Row with cohesive hover micro-interactions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-[0_10px_30px_rgba(255,255,255,0.18)]"
            >
              <span>View my work</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-600"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-red-500/55 hover:bg-red-500/[0.08] hover:text-white hover:shadow-[0_0_24px_rgba(239,68,68,0.18)]"
            >
              Say hello
            </a>

            <div className="ml-1 flex items-center gap-2.5">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Manas Goyal GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-red-500/45 hover:bg-red-500/[0.08] hover:text-white"
              >
                <GitHubIcon size={17} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Manas Goyal LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-red-500/45 hover:bg-red-500/[0.08] hover:text-white"
              >
                <LinkedInIcon size={17} />
              </a>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] text-zinc-500"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>Click the spider to throw a web &amp; watch it run across the page</span>
          </motion.p>
        </div>

        {/* Right Column: Dark HUD Profile Card with New Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div
            id="hero-profile-card"
            className="hud-card group relative w-full max-w-[390px] rounded-[26px] p-3.5 shadow-[0_24px_80px_rgba(0,0,0,0.68)]"
          >
            {/* Top HUD Header */}
            <div className="mb-3 flex items-center justify-between px-1.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase transition-colors duration-300 group-hover:text-zinc-200">
                  AI 26 // 2026
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 transition-colors duration-300 group-hover:border-white/20">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-300 uppercase">
                  VERIFIED
                </span>
              </div>
            </div>

            {/* Portrait Container */}
            <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[18px] border border-white/10 bg-zinc-900">
              <Image
                src={PERSONAL_INFO.profileImage}
                alt="Manas Goyal — Aspiring AI & GenAI Developer"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 390px"
                className="object-cover object-[50%_15%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Bottom gradient vignette for crisp text contrast */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(9,9,11,0.05) 0%, rgba(9,9,11,0) 45%, rgba(9,9,11,0.9) 100%)",
                }}
              />

              {/* Floating mosaic pixel accents */}
              {MOSAIC_PIXELS.map((px, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0.4, y: 0 }}
                  animate={{
                    opacity: [0.35, 0.85, 0.35],
                    y: [0, -4, 0],
                  }}
                  transition={{
                    duration: 3.4 + i * 0.35,
                    repeat: Infinity,
                    delay: px.delay,
                    ease: "easeInOut",
                  }}
                  className={`pointer-events-none absolute rounded-[2px] backdrop-blur-[1px] ${px.color}`}
                  style={{
                    top: px.top,
                    right: px.right,
                    bottom: px.bottom,
                    left: px.left,
                    width: `${px.size}px`,
                    height: `${px.size}px`,
                  }}
                />
              ))}

              {/* Bottom Identity Overlay */}
              <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-end justify-between gap-2">
                <div>
                  <p className="text-base font-semibold tracking-tight text-white">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-300/90 uppercase">
                    AI &amp; GenAI Dev
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 backdrop-blur-md">
                  <MapPin size={11} className="text-red-400" />
                  <span className="font-mono text-[10px] text-zinc-200">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Metadata Strip */}
            <div className="mt-3 flex items-center justify-between px-1.5 font-mono text-[10px] tracking-[0.16em] text-zinc-500">
              <span>MG · PORTFOLIO</span>
              <span>PYTHON · ML · GENAI</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
