"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO, TECH_TICKER_ITEMS } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden pt-28 sm:pt-36"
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

        {/* Mobile scrim for crisp readability */}
        <div className="absolute inset-0 bg-[#EEF4FD]/80 dark:bg-[#0B1324]/75 lg:hidden" />

        {/* Desktop directional scrim matching the exact screenshots */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#EEF4FD]/95 via-[#EEF4FD]/75 to-transparent dark:from-[#0B1324]/92 dark:via-[#0B1324]/70 dark:to-[#0B1324]/10" />

        {/* Top subtle edge scrim */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#EEF4FD]/70 to-transparent dark:from-[#0B1324]/75" />
      </div>

      {/* Main Left Editorial Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-[#DFB963]"
          >
            {PERSONAL_INFO.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display mt-3 text-[4rem] leading-[0.94] tracking-[-0.02em] text-[#0C2146] dark:text-[#F6F2E9] sm:text-[5.25rem]"
          >
            <span className="block">Manas</span>
            <span className="block pl-10 italic bg-gradient-to-r from-[#0E4FA8] to-[#0891B2] bg-clip-text text-transparent dark:from-[#DFB963] dark:to-[#E8C878] sm:pl-16">
              Goyal
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-6 max-w-lg text-sm leading-relaxed text-[#0C2146]/85 dark:text-[#F6F2E9]/88 sm:text-base"
          >
            {PERSONAL_INFO.heroDescription}
          </motion.p>

          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#0C2146]/10 bg-white/85 px-3.5 py-1.5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#101C33]/90"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-[#0C2146] dark:text-[#F6F2E9]">
              AI &amp; GenAI Developer · {PERSONAL_INFO.location}
            </span>
          </motion.div>

          {/* CTA Pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[#104A9C] px-6 py-3 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0D3E84] dark:bg-[#DFB963] dark:text-[#0B1324] dark:hover:bg-[#E7C677]"
            >
              <span>Explore My Work</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#0C2146]/20 bg-white/75 px-5 py-3 text-xs font-medium text-[#0C2146] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white dark:border-white/20 dark:bg-[#101C33]/75 dark:text-[#F6F2E9] dark:hover:bg-[#162544]"
            >
              <span>LinkedIn Profile</span>
              <ArrowUpRight size={14} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Edge Serif Italic Tech Ticker Strip matching screenshots */}
      <div className="relative z-10 w-full border-t border-[#0C2146]/10 bg-white/85 py-3.5 backdrop-blur-md dark:border-white/10 dark:bg-[#0B1324]/92">
        <div className="animate-ticker flex items-center gap-7 px-4">
          {[...TECH_TICKER_ITEMS, ...TECH_TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-serif-display inline-flex items-center gap-7 whitespace-nowrap text-xl italic text-[#0C2146]/80 dark:text-[#F6F2E9]/80"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#104A9C]/60 dark:bg-[#DFB963]/75" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
