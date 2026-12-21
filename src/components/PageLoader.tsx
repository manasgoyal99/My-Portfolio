"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolio";

export function PageLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const showLoader = visible && !prefersReduced;

  useEffect(() => {
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1850);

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
          key="mg-refresh-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#EEF4FD] px-6 text-[#0C2146] dark:bg-[#060913] dark:text-[#F4F7FF]"
        >
          {/* Subtle atmospheric aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#104A9C]/10 blur-3xl dark:bg-[#DFB963]/10"
          />

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute top-6 right-6 rounded-full border border-[#0C2146]/15 bg-white/80 px-3.5 py-1.5 font-mono text-[11px] text-[#0C2146]/70 transition-colors hover:border-[#104A9C] hover:text-[#104A9C] dark:border-white/15 dark:bg-[#101A2F]/80 dark:text-slate-300 dark:hover:border-[#DFB963] dark:hover:text-[#DFB963] cursor-pointer"
          >
            Skip · Esc
          </button>

          <div className="relative flex flex-col items-center text-center">
            {/* Animated MG Monogram */}
            <motion.div
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#104A9C]/25 bg-white shadow-lg dark:border-[#DFB963]/35 dark:bg-[#101A2F]"
            >
              <svg
                width="34"
                height="24"
                viewBox="0 0 34 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M2.5 20V4L9.5 14L16.5 4V20"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M31 7.5C29.7 5.3 27.6 4 25 4C21.1 4 19 6.9 19 12C19 17.1 21.1 20 25 20C28.4 20 31 17.8 31 14V12.2H25.8"
                  className="stroke-[#104A9C] dark:stroke-[#DFB963]"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            {/* Editorial Name Reveal */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="font-mono text-[11px] font-semibold tracking-[0.26em] text-[#104A9C] uppercase dark:text-[#DFB963]"
            >
              WELCOME TO MY PORTFOLIO
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-display mt-3 text-5xl tracking-tight sm:text-6xl"
            >
              Manas{" "}
              <span className="italic text-[#104A9C] dark:text-[#DFB963]">
                Goyal
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-2 font-mono text-xs tracking-[0.2em] text-slate-600 uppercase dark:text-slate-300"
            >
              {PERSONAL_INFO.role}
            </motion.p>

            {/* Progress Sweep Bar */}
            <div className="mt-7 h-[2px] w-52 overflow-hidden rounded-full bg-[#0C2146]/10 dark:bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#104A9C] via-[#0EA5E9] to-[#104A9C] dark:from-[#DFB963] dark:via-[#F6F2E9] dark:to-[#DFB963]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
