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
    }, 1150);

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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06080d] px-6 text-slate-100"
        >
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute top-6 right-6 rounded-full border border-slate-800 bg-slate-900/70 px-3.5 py-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:border-sky-400/50 hover:text-white cursor-pointer"
          >
            Skip · Esc
          </button>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/30 bg-slate-900/80 shadow-[0_0_40px_rgba(56,189,248,0.16)]">
              <span className="font-mono text-lg font-bold tracking-wider text-white">
                M<span className="text-sky-400">G</span>
              </span>
            </div>

            <p className="mt-4 font-mono text-xs tracking-[0.26em] text-slate-300 uppercase">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-sky-400/80 uppercase">
              {PERSONAL_INFO.role}
            </p>

            <div className="mt-6 h-0.5 w-44 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
