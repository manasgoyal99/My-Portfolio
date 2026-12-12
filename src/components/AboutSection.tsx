"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.07] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          label="ABOUT ME"
          title="Turning curiosity into intelligent software."
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Real Profile Photograph Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="hud-card group relative overflow-hidden rounded-[22px] p-3">
              <div className="mb-2.5 flex items-center justify-between px-1.5 font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                <span>PROFILE // 01</span>
                <span className="text-zinc-400">HARYANA, IN</span>
              </div>

              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[15px] border border-white/10 bg-zinc-900">
                <Image
                  src={PERSONAL_INFO.profileImage}
                  alt="Manas Goyal portrait"
                  fill
                  sizes="(max-width: 1024px) 92vw, 420px"
                  className="object-cover object-[50%_15%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(9,9,11,0) 50%, rgba(9,9,11,0.88) 100%)",
                  }}
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-zinc-300 uppercase">
                      {PERSONAL_INFO.title}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur-sm">
                    <MapPin size={11} className="text-red-400" />
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Bio, Journey & Interests */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="hud-card rounded-[22px] p-6 sm:p-8">
              <p className="text-lg leading-relaxed text-zinc-100 sm:text-xl">
                {PERSONAL_INFO.aboutText}
              </p>

              <p className="mt-5 text-base leading-relaxed text-zinc-400">
                {PERSONAL_INFO.journeyNote}
              </p>

              <div className="mt-7 border-t border-white/[0.07] pt-6">
                <div className="mb-3.5 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">
                  <Sparkles size={13} className="text-red-400" />
                  <span>CORE PROFESSIONAL INTERESTS</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {PERSONAL_INFO.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-white/10 bg-[#0b0b0e] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-red-500/45 hover:bg-red-500/[0.07] hover:text-white"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
