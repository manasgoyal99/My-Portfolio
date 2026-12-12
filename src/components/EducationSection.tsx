"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_ITEMS } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-t border-white/[0.07] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="06"
          label="EDUCATION"
          title="Academic background & training."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_ITEMS.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`hud-card group rounded-[22px] p-6 sm:p-7 ${
                edu.isPlaceholder ? "border-dashed border-white/15" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0b0b0e] text-zinc-300 transition-colors duration-300 group-hover:border-red-500/40 group-hover:text-red-400">
                  <GraduationCap size={18} />
                </div>
                <span className="rounded-full border border-white/10 bg-[#0b0b0e] px-3 py-1 font-mono text-[10px] text-zinc-400">
                  {edu.duration}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-white">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-zinc-300">
                {edu.institution}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {edu.notes}
              </p>

              <div className="mt-5 flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                <MapPin size={12} className="text-red-400" />
                <span>{edu.location}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
