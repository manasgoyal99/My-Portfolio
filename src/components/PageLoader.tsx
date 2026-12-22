"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, SkipForward } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

interface PageLoaderProps {
  visible: boolean;
  onClose: () => void;
}

const INTRO_DURATION_MS = 6200;

export function PageLoader({ visible, onClose }: PageLoaderProps) {
  const prefersReduced = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPlayingRef = useRef(isPlaying);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // 60fps Canvas layer rendering the futuristic skyline light rays, floating holographic bar graphs,
  // circular telemetry ring, neural energy streams connecting Manas -> 3D AI Humanoid Brain
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      if (isPlayingRef.current && !prefersReduced) {
        elapsed += dt;
        const pct = Math.min(elapsed / INTRO_DURATION_MS, 1);
        setProgress(pct);
        if (pct >= 1) {
          onClose();
          return;
        }
      }

      const t = elapsed * 0.001;
      const pct = Math.min(elapsed / INTRO_DURATION_MS, 1);

      // Deep dark architectural studio backdrop
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, "#040812");
      bgGrad.addColorStop(0.55, "#071022");
      bgGrad.addColorStop(1, "#03050C");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural skyline mullions & volumetric light rays (inspired by 1DHJCsu4I)
      ctx.save();
      const camScale = 1 + pct * 0.08;
      ctx.translate(width / 2, height / 2);
      ctx.scale(camScale, camScale);
      ctx.translate(-width / 2, -height / 2);

      // Vertical window mullions
      ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
      ctx.lineWidth = 2;
      for (let i = 1; i <= 5; i++) {
        const mx = (width / 6) * i;
        ctx.beginPath();
        ctx.moveTo(mx, 0);
        ctx.lineTo(mx, height);
        ctx.stroke();
      }

      // Soft skyline tower silhouettes in background
      ctx.fillStyle = "rgba(15, 26, 48, 0.55)";
      const buildings = [0.18, 0.34, 0.25, 0.44, 0.3, 0.38, 0.22, 0.36];
      const bw = width / buildings.length;
      buildings.forEach((bh, idx) => {
        const hPx = height * bh;
        ctx.fillRect(idx * bw + 8, height * 0.72 - hPx, bw - 18, hPx);
      });

      // Flowing cyan holographic energy wave streams connecting Manas (left-center) -> AI Entity (right)
      const leftAnchorX = width < 768 ? width * 0.32 : width * 0.36;
      const rightAnchorX = width < 768 ? width * 0.72 : width * 0.68;
      const streamY = height * 0.44;

      for (let s = 0; s < 5; s++) {
        ctx.beginPath();
        for (let step = 0; step <= 24; step++) {
          const u = step / 24;
          const x = leftAnchorX + (rightAnchorX - leftAnchorX) * u;
          const wave =
            Math.sin(u * Math.PI * 2.5 - t * 3.2 + s * 0.75) * (10 + s * 3);
          const y = streamY + (s - 2) * 14 + wave;
          if (step === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          s % 2 === 0
            ? "rgba(56, 189, 248, 0.35)"
            : "rgba(99, 102, 241, 0.28)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Glowing neural halo behind right-side 3D AI Humanoid
      const aiHalo = ctx.createRadialGradient(
        rightAnchorX,
        height * 0.43,
        10,
        rightAnchorX,
        height * 0.43,
        Math.min(width, height) * 0.28
      );
      aiHalo.addColorStop(0, "rgba(56, 189, 248, 0.28)");
      aiHalo.addColorStop(0.5, "rgba(59, 130, 246, 0.1)");
      aiHalo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = aiHalo;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, [visible, prefersReduced, onClose]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, onClose]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const px = e.clientX / window.innerWidth - 0.5;
    const py = e.clientY / window.innerHeight - 0.5;
    setTilt({
      rx: Math.round(-py * 8),
      ry: Math.round(px * 10),
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="manas-ai-3d-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={handleStageMouseMove}
          role="dialog"
          aria-modal="true"
          aria-label="Manas Goyal 3D AI Interaction Intro"
          className="fixed inset-0 z-[80] flex flex-col justify-between overflow-hidden bg-[#040812] text-white"
        >
          {/* Animated Skyline + Holographic Neural Streams Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Top Controls */}
          <div className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-5 sm:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-[#060D1E]/80 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.22em] text-sky-300 uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
              <span>AI INTERFACE · ACTIVE</span>
            </span>

            <div className="flex items-center gap-2.5">
              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? "Pause intro" : "Play intro"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-md transition-colors hover:border-sky-400 cursor-pointer"
                >
                  {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                  <span>{isPlaying ? "Pause" : "Play"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white px-4 py-1.5 font-mono text-[11px] font-semibold text-[#040812] transition-transform hover:scale-[1.03] cursor-pointer"
              >
                <span>Skip Intro</span>
                <SkipForward size={12} />
              </button>
            </div>
          </div>

          {/* Center 3D Perspective Composition matching Pinterest 1DHJCsu4I */}
          <div
            className="relative z-20 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12"
            style={{ perspective: "1300px" }}
          >
            {/* LEFT-CENTER: Manas Goyal Real Portrait interacting with holographic glass interface */}
            <motion.div
              initial={{ opacity: 0, x: -24, scale: 0.94 }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
                rotateX: tilt.rx * 0.4,
                rotateY: tilt.ry * 0.5 + 4,
              }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto flex flex-col items-center lg:col-span-5"
            >
              <div className="relative h-[230px] w-[195px] overflow-hidden rounded-[24px] border border-sky-400/40 bg-[#081226] shadow-[0_24px_80px_rgba(56,189,248,0.22)] sm:h-[310px] sm:w-[255px]">
                <Image
                  src={PERSONAL_INFO.passImage}
                  alt="Manas Goyal interacting with AI"
                  fill
                  priority
                  unoptimized
                  sizes="260px"
                  className="object-cover object-top"
                />
                {/* Subtle cyan rim highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#040812]/55 via-transparent to-sky-400/20"
                />
              </div>
            </motion.div>

            {/* CENTER FLOATING HOLOGRAPHIC DATA HUD PANEL (between Manas & AI Entity) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotateX: tilt.rx * 0.6,
                rotateY: tilt.ry * 0.7,
              }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-xs rounded-2xl border border-sky-400/45 bg-sky-500/[0.08] p-4 shadow-[0_0_50px_rgba(56,189,248,0.18)] backdrop-blur-md lg:col-span-3"
            >
              <div className="flex items-center justify-between font-mono text-[9px] text-sky-300">
                <span>AI CORE · SYNC</span>
                <span>LIVE MODEL</span>
              </div>

              {/* Animated Bar Graph & Circular Telemetry Gauge (seen in 1DHJCsu4I frames) */}
              <div className="mt-3 flex items-center gap-3">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-sky-400/80 bg-sky-400/10">
                  <span className="font-mono text-[11px] font-bold text-white">
                    AI
                  </span>
                </div>
                <div className="grid h-14 flex-1 grid-cols-6 items-end gap-1">
                  {[42, 68, 54, 88, 76, 95].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={
                        prefersReduced
                          ? undefined
                          : { height: [`${Math.max(25, h - 22)}%`, `${h}%`, `${Math.max(30, h - 14)}%`] }
                      }
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: i * 0.12,
                      }}
                      className="w-full rounded-t bg-gradient-to-t from-blue-500 to-cyan-300"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-3 border-t border-sky-400/20 pt-2.5 text-center">
                <p className="font-serif-display text-2xl tracking-tight text-white">
                  Manas <span className="italic text-sky-300">Goyal</span>
                </p>
                <p className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-sky-200 uppercase">
                  AI/ML · Python · GenAI
                </p>
              </div>
            </motion.div>

            {/* RIGHT SIDE: 3D Translucent Holographic AI Entity with Glowing Neural Brain */}
            <motion.div
              initial={{ opacity: 0, x: 28, scale: 0.9 }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
                y: prefersReduced ? 0 : [-4, 6, -4],
                rotateY: tilt.ry * 0.6 - 8,
              }}
              transition={{
                opacity: { duration: 0.9, delay: 0.45 },
                x: { duration: 0.9, delay: 0.45 },
                scale: { duration: 0.9, delay: 0.45 },
                y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="mx-auto flex flex-col items-center justify-center lg:col-span-4"
            >
              <svg
                viewBox="0 0 240 280"
                className="h-[210px] w-[180px] drop-shadow-[0_0_26px_rgba(56,189,248,0.45)] sm:h-[290px] sm:w-[240px]"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="holoBody" x1="0" y1="0" x2="240" y2="280" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#BAE6FD" stopOpacity="0.92" />
                    <stop offset="0.55" stopColor="#38BDF8" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#818CF8" stopOpacity="0.22" />
                  </linearGradient>
                </defs>

                {/* Head & Neural Brain Glow */}
                <circle
                  cx="120"
                  cy="64"
                  r="34"
                  fill="url(#holoBody)"
                  fillOpacity="0.2"
                  stroke="#7DD3FC"
                  strokeWidth="2"
                />
                {/* Neural Cortex Circuitry inside Brain */}
                <circle cx="114" cy="54" r="14" stroke="#E0F2FE" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx="116" cy="54" r="4.5" fill="#F0F9FF" />
                <path
                  d="M148 58 C176 48, 198 42, 224 46 M148 66 C178 66, 202 72, 226 68"
                  stroke="#38BDF8"
                  strokeWidth="1.4"
                  strokeOpacity="0.7"
                />

                {/* Neck & Holographic Torso */}
                <path
                  d="M108 98 L132 98 L136 116 L104 116 Z"
                  fill="url(#holoBody)"
                  fillOpacity="0.25"
                  stroke="#38BDF8"
                  strokeWidth="1.4"
                />
                <path
                  d="M72 126 C84 114, 156 114, 168 126 L154 222 C140 232, 100 232, 86 222 Z"
                  fill="url(#holoBody)"
                  fillOpacity="0.22"
                  stroke="#7DD3FC"
                  strokeWidth="2"
                />

                {/* Glowing AI Chest Reactor Core (exact signature detail in 1DHJCsu4I frames 00:03.5-00:05.5) */}
                <circle cx="120" cy="158" r="18" fill="rgba(56,189,248,0.22)" stroke="#BAE6FD" strokeWidth="2" />
                <circle cx="120" cy="158" r="8" fill="#E0F2FE" />

                {/* Extended Hand Reaching Toward Manas's Holographic Charts */}
                <path
                  d="M74 132 L32 146 L16 142"
                  stroke="#BAE6FD"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="16" cy="142" r="5" fill="#7DD3FC" />

                {/* Futuristic Body Circuit Lines */}
                <path
                  d="M120 176 L120 218 M102 184 L106 218 M138 184 L134 218"
                  stroke="#38BDF8"
                  strokeWidth="1.4"
                  strokeOpacity="0.7"
                />
              </svg>
            </motion.div>
          </div>

          {/* Cinematic Tagline Strip + Progress Bar matching 1DHJCsu4I */}
          <div className="relative z-30 mx-auto w-full max-w-6xl px-5 pb-6 sm:px-8">
            <div className="mb-4 inline-block border-l-2 border-sky-400 bg-[#060D1E]/75 px-3.5 py-2 backdrop-blur-md">
              <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-white uppercase sm:text-xs">
                AI-POWERED INTELLIGENT ENGINEERING
              </p>
              <p className="font-mono text-[9px] tracking-[0.14em] text-sky-300 uppercase">
                MANAS GOYAL · ENTERING PORTFOLIO
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
                <div
                  style={{ width: `${Math.round(progress * 100)}%` }}
                  className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-400 transition-[width] duration-75"
                />
              </div>

              <button
                type="button"
                onClick={onClose}
                className="font-mono text-[10px] tracking-[0.18em] text-slate-300 uppercase hover:text-white cursor-pointer"
              >
                {prefersReduced
                  ? "Enter Portfolio →"
                  : `${Math.round(progress * 100)}%`}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
