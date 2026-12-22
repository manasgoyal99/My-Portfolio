"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Mail,
  RotateCcw,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

interface HeroSectionProps {
  onOpenResume?: () => void;
  onReplayIntro?: () => void;
}

export function HeroSection({ onOpenResume, onReplayIntro }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] flex-col justify-center overflow-hidden pt-28 pb-16 sm:min-h-[92vh] sm:pt-36"
    >
      {/* Clean Full-Bleed Hero Background Photograph — anchored near top so head, hand & holo charts stay crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src={PERSONAL_INFO.profileImage}
          alt="Manas Goyal interacting with holographic AI UI"
          fill
          priority
          unoptimized
          quality={100}
          sizes="100vw"
          className="object-cover object-[72%_8%] lg:object-[78%_6%]"
        />

        {/* Mobile scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#EEF4FD]/88 via-[#EEF4FD]/70 to-[#EEF4FD]/50 dark:from-[#05060B]/88 dark:via-[#05060B]/64 dark:to-[#05060B]/45 lg:hidden" />

        {/* Desktop left-only scrim leaving Manas & glowing blue UI panels crisp on the right */}
        <div
          className="hidden lg:block absolute inset-0 dark:hidden"
          style={{
            background:
              "linear-gradient(90deg, rgba(238,244,253,0.97) 0%, rgba(238,244,253,0.88) 32%, rgba(238,244,253,0.42) 48%, rgba(238,244,253,0) 60%)",
          }}
        />
        <div
          className="hidden lg:dark:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(5,6,11,0.96) 0%, rgba(5,6,11,0.84) 30%, rgba(5,6,11,0.34) 45%, rgba(5,6,11,0) 58%)",
          }}
        />
      </div>

      {/* Main Left Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#104A9C] uppercase dark:text-blue-400"
          >
            {PERSONAL_INFO.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display mt-3 text-[4rem] leading-[0.94] tracking-[-0.02em] text-[#0C2146] dark:text-white sm:text-[5.25rem]"
          >
            <span className="block">Manas</span>
            <span className="block pl-10 italic bg-gradient-to-r from-[#104A9C] to-[#4F46E5] bg-clip-text text-transparent dark:from-blue-400 dark:to-violet-400 sm:pl-16">
              Goyal
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-5 max-w-lg text-sm leading-relaxed text-[#0C2146]/85 dark:text-slate-300 sm:text-base"
          >
            {PERSONAL_INFO.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="mt-5 flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#0C2146]/70 dark:text-slate-400"
          >
            <span>{PERSONAL_INFO.location}</span>
            <span className="opacity-35">·</span>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#104A9C] dark:hover:text-blue-400"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={12} />
            </a>
            {onReplayIntro && (
              <>
                <span className="opacity-35">·</span>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1 hover:text-[#104A9C] dark:hover:text-blue-400 cursor-pointer"
                >
                  <RotateCcw size={11} />
                  <span>Replay Intro</span>
                </button>
              </>
            )}
          </motion.div>

          {/* Clean Minimal CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[#104A9C] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#0D3E84] dark:bg-white dark:text-[#05060B] dark:hover:bg-slate-200"
            >
              <span>Explore My Work</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            {onOpenResume && (
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-[#0C2146]/20 bg-white/85 px-5 py-3 text-xs font-semibold text-[#0C2146] backdrop-blur-md transition-colors hover:border-[#104A9C] dark:border-white/15 dark:bg-[#0B0E18]/90 dark:text-white dark:hover:border-blue-400/60 cursor-pointer"
              >
                <Download size={14} />
                <span>Download Resume</span>
              </button>
            )}

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#0C2146]/18 bg-white/80 px-5 py-3 text-xs font-medium text-[#0C2146] backdrop-blur-md transition-colors hover:bg-white dark:border-white/15 dark:bg-[#0B0E18]/80 dark:text-slate-200 dark:hover:border-white/35"
            >
              <Mail size={14} />
              <span>Contact Me</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
