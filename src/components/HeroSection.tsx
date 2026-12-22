"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#05070D] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Premium Dark Futuristic Studio Environment (#05070D + Subtle Navy Glow + Fine Grid) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Subtle Architectural Grid Pattern faded cleanly */}
        <div
          className="absolute inset-0 opacity-25"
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

        {/* Soft Electric Blue Studio Ambient Aura (Right behind portrait & subtle corner wash) */}
        <div
          className="absolute top-1/4 -left-32 h-[420px] w-[420px] rounded-full opacity-20 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(30,64,175,0.65) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/3 right-0 h-[480px] w-[480px] rounded-full opacity-28 blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.5) 0%, rgba(14,165,233,0.2) 55%, transparent 80%)",
          }}
        />

        {/* Subtle Peripheral Micro-Particles (strictly away from face & headline center) */}
        <span className="absolute top-28 right-[14%] h-1 w-1 rounded-full bg-blue-400/50" />
        <span className="absolute bottom-24 left-[8%] h-1 w-1 rounded-full bg-sky-300/40" />
        <span className="absolute top-[60%] right-[6%] h-1.5 w-1.5 rounded-full bg-blue-500/35" />
      </div>

      {/* Balanced 2-Column Hero Container (Vertically Centered) */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE – VERTICALLY CENTERED TEXT CONTENT */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="font-mono text-[11px] font-semibold tracking-[0.2em] text-blue-400 uppercase sm:text-xs"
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
              className="font-serif-display mt-3 text-5xl leading-[0.95] tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.6rem]"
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
              className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A1020]/80 px-3.5 py-1.5 font-mono text-xs text-slate-300 backdrop-blur-md"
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
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-xs font-semibold text-white backdrop-blur-md transition-colors duration-250 hover:border-blue-400/60 hover:bg-white/[0.08]"
              >
                <Mail size={14} className="text-blue-400" />
                <span>Contact Me</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT SIDE – BALANCED GLASSMORPHISM STUDIO PORTRAIT */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-6"
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[28px] border border-blue-400/20 bg-[#080E1E]/75 shadow-[0_28px_90px_rgba(30,64,175,0.28)] backdrop-blur-md lg:ml-auto">
              <Image
                src={PERSONAL_INFO.profileImage}
                alt="Manas Goyal AI/ML Developer"
                fill
                priority
                unoptimized
                quality={100}
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover object-top"
              />

              {/* Natural Dark Edge Blending & Subtle Bottom Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070D] via-transparent to-transparent opacity-80"
              />

              {/* Subtle Glassmorphism AI Studio Badge */}
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-2xl border border-white/15 bg-[#05070D]/75 px-4 py-3 backdrop-blur-xl">
                <div>
                  <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-blue-400 uppercase">
                    AI · ML · GENAI
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white">
                    Intelligent Python Systems
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300">
                  <Sparkles size={14} />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
