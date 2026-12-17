"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolio";

export function PageLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const showLoader = visible && !prefersReduced;

  useEffect(() => {
    if (prefersReduced) {
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1100);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {showLoader && (
        <motion.div
          key="arch-page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-50 px-6 text-slate-900 dark:bg-[#06080d] dark:text-slate-100"
        >
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute top-6 right-6 rounded-full border border-slate-300 bg-white/80 px-3.5 py-1.5 font-mono text-[11px] text-slate-600 transition-colors hover:border-sky-500/60 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-sky-400/50 dark:hover:text-white cursor-pointer"
          >
            Skip · Esc
          </button>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-500/35 bg-white shadow-[0_0_40px_rgba(2,132,199,0.16)] dark:border-sky-400/30 dark:bg-slate-900/80 dark:shadow-[0_0_40px_rgba(56,189,248,0.16)]">
              <span className="font-mono text-lg font-bold tracking-wider text-slate-900 dark:text-white">
                M<span className="text-sky-600 dark:text-sky-400">G</span>
              </span>
            </div>

            <p className="mt-4 font-mono text-xs tracking-[0.26em] text-slate-700 uppercase dark:text-slate-300">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400/80">
              {PERSONAL_INFO.role}
            </p>

            <div className="mt-6 h-0.5 w-44 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 dark:from-indigo-400 dark:via-sky-400 dark:to-emerald-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
