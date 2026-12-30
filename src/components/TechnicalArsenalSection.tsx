"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export function TechnicalArsenalSection() {
  return (
    <section
      id="arsenal"
      className="relative border-t border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-7">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-sky-400 uppercase">
              TECHNICAL SKILLS
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-white sm:text-5xl">
              Core{" "}
              <span className="italic text-sky-400">Technologies</span>
            </h2>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-7xl">
            04
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="arch-card rounded-2xl p-6"
            >
              <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-sky-400 uppercase">
                {category.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-[#06080F] px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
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
