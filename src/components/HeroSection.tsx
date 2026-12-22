"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050811] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Full-Bleed Hero Photo Background (Seamless Atmospheric Left Extension + Crisp Uncropped Center-Right Scene) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Layer 1: Full-width atmospheric extension of the scene behind text so left side glows naturally instead of solid black */}
        <Image
          src={PERSONAL_INFO.profileImage}
          alt=""
          fill
          priority
          unoptimized
          quality={85}
          sizes="100vw"
          className="hidden sm:block scale-105 object-cover object-[28%_18%] opacity-75 blur-lg"
        />

        {/* Balanced readability gradient (preserves ambient holographic light behind left text) */}
        <div
          className="hidden sm:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(5,8,17,0.58) 0%, rgba(5,8,17,0.34) 40%, rgba(5,8,17,0.08) 72%, rgba(5,8,17,0.28) 100%)",
          }}
        />

        {/* Mobile: full background portrait framed so face & UI sit above lower text */}
        <Image
          src={PERSONAL_INFO.profileImage}
          alt="Manas Goyal interacting with holographic AI UI"
          fill
          priority
          unoptimized
          quality={100}
          sizes="100vw"
          className="object-cover object-[64%_top] sm:hidden"
        />

        {/* Desktop & Tablet Layer 2: Uncropped crisp active scene (0%..65% height) centered-right behind text edge & across hero */}
        <div
          className="hidden sm:block absolute top-0 right-[2%] lg:right-[4%] h-[155%] w-auto aspect-[4/5]"
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 14%, black 28%, black 90%, transparent 100%)",
            maskImage:
              "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 14%, black 28%, black 90%, transparent 100%)",
          }}
        >
          <Image
            src={PERSONAL_INFO.profileImage}
            alt="Manas Goyal interacting with holographic AI UI"
            fill
            priority
            unoptimized
            quality={100}
            sizes="(max-width: 1024px) 82vw, 75vw"
            className="object-contain object-top"
          />
        </div>

        {/* Bottom & mobile contrast scrim for smooth section transition */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/45 to-transparent sm:via-transparent" />
      </div>

      {/* Left Editorial Identity + Two Action Buttons */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl pt-[46vh] sm:pt-0 lg:max-w-lg">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="font-mono text-[11px] font-semibold tracking-[0.2em] text-blue-400 uppercase drop-shadow sm:text-xs"
          >
            {PERSONAL_INFO.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif-display mt-3 text-5xl leading-[0.95] tracking-[-0.02em] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.75)] sm:text-6xl lg:text-[4.6rem]"
          >
            <span className="block">Manas</span>
            <span className="block pl-8 italic bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent sm:pl-12">
              Goyal
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-5 max-w-md text-sm leading-relaxed text-slate-200 drop-shadow sm:text-base"
          >
            {PERSONAL_INFO.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#070C18]/80 px-3.5 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-md"
          >
            <MapPin size={13} className="text-blue-400" />
            <span>{PERSONAL_INFO.location}</span>
          </motion.div>

          {/* Two Clean Professional CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3.5 text-xs font-semibold text-white shadow-[0_10px_30px_rgba(59,130,246,0.35)] transition-colors duration-250 hover:bg-blue-400"
            >
              <span>Explore My Projects</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-250 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-6 py-3.5 text-xs font-semibold text-white backdrop-blur-md transition-colors duration-250 hover:border-blue-400/60 hover:bg-white/[0.14]"
            >
              <Mail size={14} className="text-blue-400" />
              <span>Contact Me</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
