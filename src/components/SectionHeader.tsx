"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  index,
  label,
  title,
  subtitle,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500/90" />
          <span className="font-mono text-[11px] tracking-[0.24em] text-zinc-400 uppercase">
            {index} {"//"} {label}
          </span>
          <span className="hidden h-px w-12 bg-gradient-to-r from-white/20 to-transparent sm:inline-block" />
        </div>
        <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </motion.div>
  );
}
