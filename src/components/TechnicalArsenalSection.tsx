"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export function TechnicalArsenalSection() {
  return (
    <section
      id="arsenal"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#104A9C] uppercase dark:text-blue-400">
              TECHNICAL SKILLS
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-white sm:text-5xl">
              Core{" "}
              <span className="italic text-[#104A9C] dark:text-blue-400">
                Technologies
              </span>
            </h2>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            04
          </span>
        </div>

        {/* Minimal Clean Category Grid — Simple Technology Labels Only */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="arch-card rounded-[22px] p-6"
            >
              <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-[#104A9C] uppercase dark:text-blue-400">
                {category.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#0C2146]/10 bg-[#EEF4FD]/75 px-3 py-1.5 text-xs font-medium text-[#0C2146] dark:border-white/10 dark:bg-[#05060B] dark:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
