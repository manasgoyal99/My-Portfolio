"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] flex-col justify-end overflow-hidden bg-[#060914] pt-28 pb-14 sm:min-h-[92vh] sm:pb-20"
    >
      {/* Right-weighted Crisp Hologram Background — feathered smoothly into #060914 on left so zero text obscures face or hologram charts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full lg:w-[74%]"
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.65) 14%, black 30%, black 100%)",
          maskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.65) 14%, black 30%, black 100%)",
        }}
      >
        <Image
          src={PERSONAL_INFO.profileImage}
          alt="Manas Goyal interacting with holographic AI UI"
          fill
          priority
          unoptimized
          quality={100}
          sizes="(max-width: 1024px) 100vw, 74vw"
          className="object-cover object-[68%_8%] lg:object-[62%_6%]"
        />

        {/* Soft bottom & mobile scrim keeping text readable without dulling Manas or the glowing panels */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060914] via-[#060914]/35 to-transparent lg:via-transparent" />
      </div>

      {/* Bottom-Left Editorial Identity Block (No buttons below text; leaves Manas & holographic screens 100% clear) */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-md">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="font-mono text-[11px] font-semibold tracking-[0.2em] text-blue-400 uppercase"
          >
            {PERSONAL_INFO.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display mt-3 text-[3.5rem] leading-[0.94] tracking-[-0.02em] text-white sm:text-[4.75rem]"
          >
            <span className="block">Manas</span>
            <span className="block pl-8 italic bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent sm:pl-12">
              Goyal
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            {PERSONAL_INFO.heroDescription}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="mt-4 font-mono text-xs text-slate-400"
          >
            {PERSONAL_INFO.location}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
