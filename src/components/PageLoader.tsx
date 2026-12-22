"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, SkipForward } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

interface PageLoaderProps {
  visible: boolean;
  onClose: () => void;
}

const INTRO_DURATION_MS = 5600;

export function PageLoader({ visible, onClose }: PageLoaderProps) {
  const prefersReduced = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPlayingRef = useRef(isPlaying);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Animated 60fps Canvas recreation of Pinterest Reference 2 (https://pin.it/3eOb2hVoH):
  // Futuristic dark studio holographic AI telemetry wall with glowing cyan circular core & purple corridor lighting
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const startTime = performance.now();
    let elapsed = 0;
    let lastTime = startTime;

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

      // Deep black obsidian studio backdrop
      ctx.fillStyle = "#03050B";
      ctx.fillRect(0, 0, width, height);

      // Camera push-in zoom effect matching reference framing
      const camZoom = 1 + pct * 0.12;
      const camX = (pct - 0.5) * -18;

      ctx.save();
      ctx.translate(width / 2 + camX, height / 2);
      ctx.scale(camZoom, camZoom);
      ctx.translate(-width / 2, -height / 2);

      // Right neon corridor rim light (blue/violet strips from reference 3eOb2hVoH)
      const corridorGrad = ctx.createLinearGradient(width * 0.72, 0, width, height);
      corridorGrad.addColorStop(0, "rgba(59, 130, 246, 0.02)");
      corridorGrad.addColorStop(0.5, "rgba(139, 92, 246, 0.16)");
      corridorGrad.addColorStop(1, "rgba(56, 189, 248, 0.12)");
      ctx.fillStyle = corridorGrad;
      ctx.fillRect(width * 0.75, 0, width * 0.25, height);

      // Neon vertical corridor light bar
      const barX = width * 0.9;
      ctx.fillStyle = "rgba(139, 92, 246, 0.55)";
      ctx.fillRect(barX, height * 0.12, 2, height * 0.76);

      // Center holographic AI Glass Wall glow
      const cx = width * 0.5;
      const cy = height * 0.48;
      const coreRadius = Math.min(width, height) * 0.21;

      const aura = ctx.createRadialGradient(cx, cy, coreRadius * 0.1, cx, cy, coreRadius * 2.3);
      aura.addColorStop(0, "rgba(56, 189, 248, 0.24)");
      aura.addColorStop(0.45, "rgba(59, 130, 246, 0.12)");
      aura.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Outer glass screen grid frame
      const panelW = Math.min(width * 0.84, 900);
      const panelH = Math.min(height * 0.7, 520);
      const px = cx - panelW / 2;
      const py = cy - panelH / 2;

      ctx.strokeStyle = "rgba(56, 189, 248, 0.24)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(px, py, panelW, panelH);

      // Left holographic equalizer bars inside glass wall (visible in 3eOb2hVoH frames 00:00–00:04)
      const barsX = px + panelW * 0.06;
      const barsY = cy - 40;
      for (let i = 0; i < 16; i++) {
        const barH = (Math.sin(t * 3.2 + i * 0.6) * 0.4 + 0.55) * 68;
        ctx.fillStyle =
          i % 3 === 0 ? "rgba(139, 92, 246, 0.7)" : "rgba(56, 189, 248, 0.65)";
        ctx.fillRect(barsX + i * 9, barsY + (68 - barH), 5, barH);
      }

      // Rotating segmented holographic AI dial rings
      const rings = [
        { r: coreRadius, speed: 0.45, dash: [24, 10], color: "rgba(56, 189, 248, 0.72)", w: 2 },
        { r: coreRadius * 0.78, speed: -0.68, dash: [14, 12], color: "rgba(99, 102, 241, 0.68)", w: 2.4 },
        { r: coreRadius * 0.56, speed: 0.95, dash: [8, 8], color: "rgba(56, 189, 248, 0.88)", w: 1.5 },
      ];

      rings.forEach((ring) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * ring.speed);
        ctx.beginPath();
        ctx.setLineDash(ring.dash);
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = ring.w;
        ctx.stroke();
        ctx.restore();
      });

      // Central activation pulse (matches glowing ring pulse at 00:02-00:04)
      const pulse = 1 + Math.sin(t * 4) * 0.08;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 0.28 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(186, 230, 253, 0.85)";
      ctx.stroke();

      // Right holographic telemetry lines
      const rightX = px + panelW * 0.74;
      for (let r = 0; r < 6; r++) {
        const lineW = (0.45 + 0.45 * Math.abs(Math.sin(t * 1.4 + r))) * (panelW * 0.18);
        ctx.fillStyle = r % 2 === 0 ? "rgba(56, 189, 248, 0.45)" : "rgba(167, 139, 250, 0.4)";
        ctx.fillRect(rightX, cy - 55 + r * 20, lineW, 4);
      }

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

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="holographic-cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Manas Goyal Cinematic Opening"
          className="fixed inset-0 z-[80] flex flex-col justify-between overflow-hidden bg-[#03050B] text-white"
        >
          {/* Fullscreen 60fps Holographic Telemetry Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Top Controls */}
          <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-6 sm:px-8">
            <span className="font-mono text-[10px] tracking-[0.24em] text-sky-300/90 uppercase">
              INITIALIZING AI PORTFOLIO
            </span>

            <div className="flex items-center gap-2.5">
              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? "Pause intro" : "Play intro"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-md transition-colors hover:border-blue-400 cursor-pointer"
                >
                  {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                  <span>{isPlaying ? "Pause" : "Play"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white px-4 py-1.5 font-mono text-[11px] font-semibold text-[#03050B] transition-transform hover:scale-[1.03] cursor-pointer"
              >
                <span>Skip Intro</span>
                <SkipForward size={12} />
              </button>
            </div>
          </div>

          {/* Center Editorial Identity Overlay */}
          <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center px-6 text-center pointer-events-none">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-mono text-[11px] tracking-[0.26em] text-sky-300 uppercase"
            >
              {PERSONAL_INFO.role}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="font-serif-display mt-3 text-5xl tracking-tight text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] sm:text-7xl"
            >
              Manas <span className="italic text-blue-400">Goyal</span>
            </motion.h1>
          </div>

          {/* Bottom Timeline Scrubber & Enter Action */}
          <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center gap-4 px-5 pb-7 sm:px-8">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
              <div
                style={{ width: `${Math.round(progress * 100)}%` }}
                className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-400 transition-[width] duration-75"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              className="font-mono text-[10px] tracking-[0.18em] text-slate-300 uppercase hover:text-white cursor-pointer"
            >
              {prefersReduced ? "Enter Portfolio →" : `${Math.round(progress * 100)}%`}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
