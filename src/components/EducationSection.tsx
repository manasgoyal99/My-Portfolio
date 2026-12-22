"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_RECORDS } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-cyan-400">
              EDUCATION &amp; CERTIFICATIONS
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9] sm:text-5xl">
              Academic{" "}
              <span className="italic text-[#104A9C] dark:text-[#DFB963]">
                Foundation
              </span>
            </h2>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            07
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_RECORDS.map((record, idx) => (
            <motion.div
              key={record.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="arch-card rounded-[22px] p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0C2146]/10 bg-[#EEF4FD] text-[#104A9C] dark:border-white/10 dark:bg-[#0B1324] dark:text-[#DFB963]">
                  {idx === 0 ? (
                    <GraduationCap size={19} />
                  ) : (
                    <Award size={19} />
                  )}
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#0C2146]/55 uppercase dark:text-slate-400">
                  {record.type}
                </span>
              </div>

              <h3 className="font-serif-display mt-5 text-2xl text-[#0C2146] dark:text-[#F6F2E9]">
                {record.degree}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#104A9C] dark:text-[#DFB963]">
                {record.institution}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
                {record.details}
              </p>

              <div className="mt-5 flex items-center gap-1.5 border-t border-[#0C2146]/10 pt-4 font-mono text-[11px] text-[#0C2146]/60 dark:border-white/10 dark:text-slate-400">
                <MapPin
                  size={12}
                  className="text-[#104A9C] dark:text-[#DFB963]"
                />
                <span>{record.location}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
