"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Sparkles } from "lucide-react";
import { PERSONAL_INFO, TECH_TICKER_ITEMS } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-10 sm:pt-36 sm:pb-14"
    >
      {/* Subtle Architectural Blueprint Grid + Radial Spotlight */}
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-b from-sky-400/15 via-indigo-400/10 to-transparent blur-3xl dark:from-sky-500/12 dark:via-indigo-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-slate-200 bg-white/85 px-3.5 py-1.5 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-none"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse dark:bg-emerald-400" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-slate-800 uppercase dark:text-slate-200">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-slate-400 dark:text-slate-600">·</span>
              <span className="font-mono text-[11px] tracking-[0.16em] text-sky-600 uppercase dark:text-sky-400">
                {PERSONAL_INFO.role}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-slate-900 dark:text-white sm:text-5xl lg:text-[3.55rem]"
            >
              I Build{" "}
              <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-indigo-600 bg-clip-text text-transparent dark:from-sky-300 dark:via-sky-400 dark:to-indigo-400">
                Intelligent Applications
              </span>{" "}
              That Turn Ideas Into Reality.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400"
            >
              {PERSONAL_INFO.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.44 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-500 hover:shadow-[0_10px_30px_rgba(2,132,199,0.28)] dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 dark:hover:shadow-[0_10px_32px_rgba(56,189,248,0.28)]"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-6 py-3 text-sm font-medium text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-500/70 hover:text-sky-700 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200 dark:shadow-none dark:hover:border-sky-400/60 dark:hover:bg-slate-800/90 dark:hover:text-white"
              >
                <Mail size={15} className="text-sky-600 dark:text-sky-400" />
                <span>Contact Me</span>
              </a>

              <div className="ml-1 flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Manas Goyal GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-700 shadow-sm transition-all duration-250 hover:-translate-y-0.5 hover:border-sky-500/60 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:text-white"
                >
                  <GitHubIcon size={17} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Manas Goyal LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-700 shadow-sm transition-all duration-250 hover:-translate-y-0.5 hover:border-sky-500/60 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:text-white"
                >
                  <LinkedInIcon size={17} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: New Workspace Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="arch-card group relative w-full max-w-[400px] rounded-[26px] p-3.5">
              <div className="mb-3 flex items-center justify-between px-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles size={11} className="text-sky-600 dark:text-sky-400" />
                  <span>AI SYSTEMS PORTFOLIO</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  ACTIVE
                </span>
              </div>

              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[18px] border border-slate-200 bg-slate-100 dark:border-slate-800/80 dark:bg-slate-950">
                <Image
                  src={PERSONAL_INFO.profileImage}
                  alt="Manas Goyal at his developer workstation"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 400px"
                  className="object-cover object-[76%_22%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(6,8,13,0.03) 0%, rgba(6,8,13,0) 48%, rgba(6,8,13,0.88) 100%)",
                  }}
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-base font-semibold tracking-tight text-white">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-sky-300 uppercase">
                      AI &amp; GenAI Developer
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-slate-950/75 px-2.5 py-1 font-mono text-[10px] text-slate-100 backdrop-blur-md">
                    <MapPin size={11} className="text-sky-400" />
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-slate-50/90 px-3 py-2.5 text-center dark:border-slate-800/70 dark:bg-slate-950/60">
                <div>
                  <p className="font-mono text-[9px] tracking-wider text-slate-500 uppercase">
                    FOCUS
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    AI &amp; ML
                  </p>
                </div>
                <div className="border-x border-slate-200 dark:border-slate-800/80">
                  <p className="font-mono text-[9px] tracking-wider text-slate-500 uppercase">
                    DEGREE
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    BCA
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9px] tracking-wider text-slate-500 uppercase">
                    CORE
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Python
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Technology Ticker */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-slate-200 bg-white/80 py-3.5 shadow-sm backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-900/40 dark:shadow-none">
          <div className="animate-ticker flex items-center gap-8 px-4">
            {[...TECH_TICKER_ITEMS, ...TECH_TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 whitespace-nowrap font-mono text-xs tracking-[0.14em] text-slate-600 uppercase dark:text-slate-400"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500/80 dark:bg-sky-400/75" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
