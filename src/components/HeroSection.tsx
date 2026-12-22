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
      className="relative flex min-h-screen items-center overflow-hidden bg-[#05070D] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle Futuristic Dark Studio Grid & Blue Ambient Light (#05070D) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(59,130,246,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.12) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)",
          }}
        />
        <div
          className="absolute top-1/4 -left-32 h-[420px] w-[420px] rounded-full opacity-20 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(30,64,175,0.65) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/4 right-0 h-[500px] w-[500px] rounded-full opacity-30 blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.5) 0%, rgba(14,165,233,0.2) 55%, transparent 80%)",
          }}
        />
      </div>

      {/* True Card-Free Background Image Fit (Seamless Edge Feathering into #05070D) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      >
        {/* Mobile: full background cover anchored at top so face & top hologram stay clear */}
        <Image
          src={PERSONAL_INFO.profileImage}
          alt="Manas Goyal AI/ML Developer background"
          fill
          priority
          unoptimized
          quality={100}
          sizes="100vw"
          className="object-cover object-top sm:hidden"
        />

        {/* Desktop & Tablet: uncropped 4:5 portrait fitted directly on right half without any card border */}
        <div
          className="hidden sm:block absolute inset-y-0 right-0 w-full sm:w-[70%] lg:w-[58%]"
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 20%, black 36%, black 92%, transparent 100%)",
            maskImage:
              "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 20%, black 36%, black 92%, transparent 100%)",
          }}
        >
          <Image
            src={PERSONAL_INFO.profileImage}
            alt="Manas Goyal AI/ML Developer background"
            fill
            priority
            unoptimized
            quality={100}
            sizes="(max-width: 1024px) 70vw, 58vw"
            className="object-contain object-right-top"
          />
        </div>

        {/* Seamless dark fade for mobile readability & clean bottom melt */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070D] via-[#05070D]/60 to-transparent sm:via-transparent" />
      </div>

      {/* Left Vertically Centered Editorial Text + Two CTAs */}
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
            className="font-serif-display mt-3 text-5xl leading-[0.95] tracking-[-0.02em] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.7)] sm:text-6xl lg:text-[4.6rem]"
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
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#080D1B]/80 px-3.5 py-1.5 font-mono text-xs text-slate-300 backdrop-blur-md"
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
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3.5 text-xs font-semibold text-white backdrop-blur-md transition-colors duration-250 hover:border-blue-400/60 hover:bg-white/[0.1]"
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
