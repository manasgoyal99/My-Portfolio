"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Mail,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { PERSONAL_INFO, TECH_TICKER_ITEMS } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";

interface HeroSectionProps {
  onOpenResume?: () => void;
  onReplayIntro?: () => void;
}

function NeuralParticleCanvas({
  mousePos,
}: {
  mousePos: { x: number; y: number; active: boolean };
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef(mousePos);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    mouseRef.current = mousePos;
  }, [mousePos]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
    }

    let particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 22 : 42;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 1,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const nodeColor = isDark
        ? "rgba(56, 189, 248, 0.55)"
        : "rgba(16, 74, 156, 0.35)";
      const lineRgb = isDark ? "56, 189, 248" : "16, 74, 156";

      const pointer = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 1) {
            p.x += (dx / dist) * 0.35;
            p.y += (dy / dist) * 0.35;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * (isDark ? 0.2 : 0.14);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pDist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (pDist < 150) {
            const alpha = (1 - pDist / 150) * (isDark ? 0.32 : 0.2);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${isDark ? "139, 92, 246" : "14, 165, 233"}, ${alpha.toFixed(
              3
            )})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 z-[1] h-full w-full lg:w-[62%]"
    />
  );
}

export function HeroSection({ onOpenResume, onReplayIntro }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden pt-28 sm:min-h-[94vh] sm:pt-36"
    >
      {/* Full-bleed Upper Header/Hero Background Photograph — native crisp sharpness */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src={PERSONAL_INFO.profileImage}
          alt="Manas Goyal developer workspace background"
          fill
          priority
          unoptimized
          quality={100}
          sizes="100vw"
          className="object-cover object-[76%_20%]"
        />

        {/* Mobile scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#EEF4FD]/90 via-[#EEF4FD]/72 to-[#EEF4FD]/40 dark:from-[#060913]/92 dark:via-[#060913]/72 dark:to-[#060913]/45 lg:hidden" />

        {/* Desktop left-only scrim protecting editorial typography without hazing the portrait */}
        <div
          className="hidden lg:block absolute inset-0 dark:hidden"
          style={{
            background:
              "linear-gradient(90deg, rgba(238,244,253,0.97) 0%, rgba(238,244,253,0.9) 34%, rgba(238,244,253,0.44) 50%, rgba(238,244,253,0) 62%)",
          }}
        />
        <div
          className="hidden lg:dark:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(6,9,19,0.97) 0%, rgba(6,9,19,0.88) 34%, rgba(6,9,19,0.45) 50%, rgba(6,9,19,0) 62%)",
          }}
        />
      </div>

      {/* Mouse-reactive spotlight gradient & neural particle constellation */}
      <NeuralParticleCanvas mousePos={mousePos} />
      {mousePos.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] hidden lg:block"
          style={{
            background: `radial-gradient(460px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56,189,248,0.12), rgba(139,92,246,0.06) 45%, transparent 75%)`,
          }}
        />
      )}

      {/* Main Left Editorial Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 py-10 sm:px-8">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#104A9C]/20 bg-white/80 px-3.5 py-1 backdrop-blur-md dark:border-cyan-400/25 dark:bg-[#0D162B]/80"
          >
            <Sparkles
              size={12}
              className="text-[#104A9C] dark:text-cyan-400"
            />
            <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#104A9C] uppercase dark:text-cyan-300">
              AI &amp; MACHINE LEARNING DEVELOPER
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display mt-4 text-[4rem] leading-[0.94] tracking-[-0.02em] text-[#0C2146] dark:text-[#F4F7FF] sm:text-[5.25rem]"
          >
            <span className="block">Manas</span>
            <span className="block pl-10 italic bg-gradient-to-r from-[#0E4FA8] via-[#0284C7] to-[#6366F1] bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-300 dark:to-violet-300 sm:pl-16">
              Goyal
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.24 }}
            className="mt-4 font-mono text-xs font-medium tracking-[0.16em] text-[#1D63C5] uppercase dark:text-[#DFB963]"
          >
            {PERSONAL_INFO.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-3 max-w-lg text-sm leading-relaxed text-[#0C2146]/90 dark:text-slate-200 sm:text-base"
          >
            {PERSONAL_INFO.heroDescription}
          </motion.p>

          {/* Status & Location Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-5 flex flex-wrap items-center gap-2.5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0C2146]/10 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#0D162B]/90">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]" />
              <span className="text-xs font-medium text-[#0C2146] dark:text-slate-200">
                {PERSONAL_INFO.location}
              </span>
            </div>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0C2146]/12 bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#0C2146] backdrop-blur-md transition-colors hover:border-[#104A9C] hover:text-[#104A9C] dark:border-white/12 dark:bg-[#0D162B]/85 dark:text-slate-300 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={12} />
            </a>

            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0C2146]/12 bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#0C2146] backdrop-blur-md transition-colors hover:border-[#104A9C] hover:text-[#104A9C] dark:border-cyan-400/25 dark:bg-[#0D162B]/85 dark:text-cyan-300 dark:hover:border-cyan-400 cursor-pointer"
              >
                <RotateCcw size={11} />
                <span>Replay Intro</span>
              </button>
            )}
          </motion.div>

          {/* Magnetic CTA Buttons: Explore My Work, Download Resume, Contact Me */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
              <a
                href="#work"
                data-cursor-label="ORBIT"
                className="group inline-flex items-center gap-2 rounded-full bg-[#104A9C] px-5 py-3 text-xs font-semibold text-white shadow-lg transition-colors duration-250 hover:bg-[#0D3E84] dark:bg-gradient-to-r dark:from-cyan-400 dark:to-sky-400 dark:text-[#060913] dark:hover:from-cyan-300 dark:hover:to-sky-300"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-250 group-hover:translate-x-1"
                />
              </a>
            </MagneticButton>

            {onOpenResume && (
              <MagneticButton>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0C2146]/20 bg-white/90 px-5 py-3 text-xs font-semibold text-[#0C2146] backdrop-blur-md transition-colors duration-250 hover:border-[#104A9C] hover:text-[#104A9C] dark:border-violet-400/35 dark:bg-[#0E162B]/90 dark:text-slate-100 dark:hover:border-cyan-400/70 dark:hover:text-cyan-300 cursor-pointer"
                >
                  <Download size={14} />
                  <span>Download Resume</span>
                </button>
              </MagneticButton>
            )}

            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#0C2146]/18 bg-white/85 px-5 py-3 text-xs font-medium text-[#0C2146] backdrop-blur-md transition-colors duration-250 hover:bg-white dark:border-white/20 dark:bg-[#0D162B]/80 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-white"
              >
                <Mail size={14} />
                <span>Contact Me</span>
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom Edge Serif Italic Tech Ticker Strip */}
      <div className="relative z-10 w-full border-t border-[#0C2146]/10 bg-white/90 py-3.5 backdrop-blur-md dark:border-white/10 dark:bg-[#060913]/92">
        <div className="animate-ticker flex items-center gap-7 px-4">
          {[...TECH_TICKER_ITEMS, ...TECH_TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-serif-display inline-flex items-center gap-7 whitespace-nowrap text-xl italic text-[#0C2146]/80 dark:text-slate-200/85"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#104A9C]/60 dark:bg-cyan-400/80" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
