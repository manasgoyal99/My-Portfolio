"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { PERSONAL_INFO, TECH_TICKER_ITEMS } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-36 sm:pb-14"
    >
      {/* Full-bleed Upper Header/Hero Background Photograph (scrolls away on scroll down) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src={PERSONAL_INFO.profileImage}
          alt="Manas Goyal developer workspace background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[76%_22%]"
        />

        {/* Mobile readability scrim */}
        <div className="absolute inset-0 bg-slate-50/75 dark:bg-[#06080d]/70 lg:hidden" />

        {/* Desktop directional gradient scrim: crisp text contrast left, clear photo right */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-slate-50/95 via-slate-50/78 to-slate-50/15 dark:from-[#06080d]/95 dark:via-[#06080d]/78 dark:to-[#06080d]/15" />

        {/* Top header contrast gradient */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-slate-50/85 via-slate-50/40 to-transparent dark:from-[#06080d]/85 dark:via-[#06080d]/40" />

        {/* Seamless bottom fade into lower sections */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-50 via-slate-50/70 to-transparent dark:from-[#06080d] dark:via-[#06080d]/70" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-900/80 dark:shadow-none"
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
            className="mt-7 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-slate-900 dark:text-white sm:text-5xl lg:text-[3.65rem]"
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
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-800 dark:text-slate-200 sm:text-lg"
          >
            {PERSONAL_INFO.heroDescription}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-slate-700 dark:text-slate-300"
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
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-6 py-3 text-sm font-medium text-slate-800 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-500/70 hover:text-sky-700 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-100 dark:shadow-none dark:hover:border-sky-400/60 dark:hover:bg-slate-800/90 dark:hover:text-white"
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-700 shadow-sm backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 hover:border-sky-500/60 hover:text-sky-600 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-300 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:text-white"
              >
                <GitHubIcon size={17} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Manas Goyal LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-700 shadow-sm backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 hover:border-sky-500/60 hover:text-sky-600 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-300 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:text-white"
              >
                <LinkedInIcon size={17} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Technology Ticker */}
      <div className="relative z-10 mx-auto mt-12 w-full max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 py-3.5 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/60 dark:shadow-none">
          <div className="animate-ticker flex items-center gap-8 px-4">
            {[...TECH_TICKER_ITEMS, ...TECH_TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 whitespace-nowrap font-mono text-xs tracking-[0.14em] text-slate-700 uppercase dark:text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500/80 dark:bg-sky-400/80" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
