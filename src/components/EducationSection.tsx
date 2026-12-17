"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_RECORDS } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-t border-slate-200 py-24 dark:border-slate-800/70 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
            06 // Education &amp; Training
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white sm:text-4xl">
            Academic foundation &amp; technical training.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_RECORDS.map((record, idx) => (
            <motion.div
              key={record.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="arch-card rounded-[22px] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-sky-600 dark:border-slate-800 dark:bg-slate-950 dark:text-sky-400">
                  {idx === 0 ? (
                    <GraduationCap size={19} />
                  ) : (
                    <Award size={19} />
                  )}
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-[10px] tracking-wider text-sky-700 uppercase dark:border-slate-800 dark:bg-slate-950 dark:text-sky-300">
                  {record.type}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">
                {record.degree}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                {record.institution}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {record.details}
              </p>

              <div className="mt-5 flex items-center gap-1.5 border-t border-slate-200 pt-4 font-mono text-[11px] text-slate-500 dark:border-slate-800/80">
                <MapPin size={12} className="text-sky-600 dark:text-sky-400" />
                <span>{record.location}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
