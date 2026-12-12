"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolio";

interface IntroPreloaderProps {
  onComplete?: () => void;
}

const LETTERS = ["M", "A", "N", "A", "S", "\u00A0", "G"];

export function IntroPreloader({ onComplete }: IntroPreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<
    "drop" | "expand" | "reveal" | "fadeout"
  >("drop");

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase("expand"), 900);
    const t2 = window.setTimeout(() => setPhase("reveal"), 1850);
    const t3 = window.setTimeout(() => setPhase("fadeout"), 3850);
    const t4 = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 4550);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVisible(false);
        onComplete?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "fadeout" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#050507] text-white"
        >
          {/* Top-right Skip Intro pill matching reference */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-6 right-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300 backdrop-blur-sm transition-all duration-200 hover:border-white/35 hover:bg-white/[0.08] hover:text-white cursor-pointer"
          >
            <span>Skip intro</span>
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
              Esc
            </kbd>
          </button>

          {/* Subtle ambient radial glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.06) 0%, rgba(5,5,7,0) 60%)",
            }}
          />

          {/* Top glowing orb (moonlight dome from recording 1) */}
          <motion.div
            initial={{ y: -36, opacity: 0.5, scale: 0.85 }}
            animate={{
              y: phase === "drop" ? 0 : -12,
              opacity: phase === "fadeout" ? 0 : 0.95,
              scale: 1,
            }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="pointer-events-none absolute -top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-gradient-to-b from-white via-zinc-200 to-zinc-400 shadow-[0_0_70px_rgba(255,255,255,0.45)]"
          />

          {/* Vertical light stem dropping from top orb to center */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{
              scaleY: phase === "drop" ? 1 : 0.25,
              opacity: phase === "drop" ? 0.9 : 0,
            }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="pointer-events-none absolute top-12 left-1/2 h-[34vh] w-[2px] -translate-x-1/2 bg-gradient-to-b from-white/80 via-white/40 to-transparent"
          />

          {/* Central stage */}
          <div className="relative flex flex-col items-center justify-center px-6 text-center">
            {/* Expanding horizontal hairline */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: phase === "drop" ? 0 : 1,
                opacity: phase === "drop" ? 0 : 0.28,
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute top-1/2 left-1/2 h-px w-[min(78vw,520px)] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-white to-transparent"
            />

            {/* Central glowing pinpoint flare */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: phase === "drop" ? [0, 1.4, 1] : [1, 1.15, 0.85],
                opacity: phase === "fadeout" ? 0 : 1,
              }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="mb-3 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_24px_6px_rgba(255,255,255,0.85)]"
            />

            {/* Tracked uppercase letters expanding outward */}
            <div className="relative flex items-center justify-center overflow-hidden py-1">
              {LETTERS.map((char, idx) => {
                const centerIdx = (LETTERS.length - 1) / 2;
                const dist = idx - centerIdx;
                return (
                  <motion.span
                    key={idx}
                    initial={{
                      opacity: 0,
                      x: dist * -14,
                      filter: "blur(6px)",
                    }}
                    animate={{
                      opacity: phase === "drop" ? 0 : 1,
                      x: phase === "drop" ? dist * -14 : 0,
                      filter: phase === "drop" ? "blur(6px)" : "blur(0px)",
                    }}
                    transition={{
                      duration: 0.85,
                      delay: Math.abs(dist) * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block text-3xl font-light tracking-[0.28em] text-zinc-100 sm:text-5xl md:text-6xl"
                  >
                    {char}
                  </motion.span>
                );
              })}
            </div>

            {/* Thin divider line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: phase === "reveal" || phase === "fadeout" ? 1 : 0,
                opacity: phase === "reveal" || phase === "fadeout" ? 0.5 : 0,
              }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="mt-5 h-px w-14 bg-zinc-400"
            />

            {/* Full name & role */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: phase === "reveal" || phase === "fadeout" ? 1 : 0,
                y: phase === "reveal" || phase === "fadeout" ? 0 : 10,
              }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-4 flex flex-col items-center gap-1"
            >
              <p className="text-sm font-medium tracking-wide text-zinc-200 sm:text-base">
                {PERSONAL_INFO.name}
              </p>
              <p className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                {PERSONAL_INFO.title}
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
