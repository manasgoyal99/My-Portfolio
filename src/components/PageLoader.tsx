"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Play, SkipForward, Volume2, VolumeX } from "lucide-react";

interface PageLoaderProps {
  visible: boolean;
  onClose: () => void;
}

export function PageLoader({ visible, onClose }: PageLoaderProps) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const vid = videoRef.current;
    const bgVid = bgVideoRef.current;
    if (!vid) return;

    vid.currentTime = 0;
    vid.muted = true;
    if (bgVid) {
      bgVid.currentTime = 0;
      bgVid.muted = true;
    }

    if (prefersReduced) {
      vid.pause();
      bgVid?.pause();
      return;
    }

    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setAutoplayBlocked(false);
          bgVid?.play().catch(() => {});
        })
        .catch(() => {
          setAutoplayBlocked(true);
        });
    }
  }, [visible, prefersReduced]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, onClose]);

  const handlePlayFallback = () => {
    const vid = videoRef.current;
    const bgVid = bgVideoRef.current;
    if (!vid) return;
    vid
      .play()
      .then(() => {
        setAutoplayBlocked(false);
        bgVid?.play().catch(() => {});
      })
      .catch(() => {});
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const next = !isMuted;
    vid.muted = next;
    setIsMuted(next);
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setProgress(vid.currentTime / vid.duration);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="manas-cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Manas Goyal Introduction Video"
          className="fixed inset-0 z-[80] h-screen w-screen overflow-hidden bg-black text-white"
        >
          {/* Blurred Ambient Same-Video Layer filling extra space on portrait/mobile viewports without cropping */}
          <video
            ref={bgVideoRef}
            src="/videos/manas-intro.mp4"
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-3xl"
          />

          {/* Smooth Black-to-Video Reveal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="relative z-10 flex h-full w-full items-center justify-center"
          >
            {/* Original Aspect Ratio Preserved (object-contain, zero zoom-in/out, face & upper body never cropped) */}
            <video
              ref={videoRef}
              src="/videos/manas-intro.mp4"
              poster="/images/manas-hero-holo.jpg"
              autoPlay
              muted
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onEnded={onClose}
              className="h-full w-full object-contain"
            />
          </motion.div>

          {/* Subtle Cinematic Blue & Vignette Lighting (Never darkens face center) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 68%, rgba(5,7,13,0.9) 100%)",
            }}
          />

          {/* Top Bar: Sound Control & Visible SKIP INTRO */}
          <div className="pointer-events-none absolute top-0 right-0 left-0 z-30 mx-auto flex max-w-6xl items-center justify-between px-4 pt-5 sm:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-black/50 px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-blue-300 uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span>AI/ML STUDIO</span>
            </span>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-slate-200 backdrop-blur-md transition-colors hover:border-blue-400 hover:text-white cursor-pointer"
              >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-4 py-2 font-mono text-[11px] font-semibold tracking-wider text-white uppercase backdrop-blur-md transition-colors hover:border-blue-400 hover:bg-blue-500 cursor-pointer"
              >
                <span>Skip Intro</span>
                <SkipForward size={12} />
              </button>
            </div>
          </div>

          {/* Center Play Button Fallback if Browser Autoplay Blocked */}
          {autoplayBlocked && (
            <div className="absolute inset-0 z-35 flex items-center justify-center bg-black/55 backdrop-blur-xs">
              <button
                type="button"
                onClick={handlePlayFallback}
                className="inline-flex items-center gap-2.5 rounded-full bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-2xl transition-transform hover:scale-105 cursor-pointer"
              >
                <Play size={18} />
                <span>Play Intro Video</span>
              </button>
            </div>
          )}

          {/* Bottom Cinematic Identity + Minimal ENTER PORTFOLIO */}
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-30 mx-auto max-w-6xl px-4 pb-6 sm:px-8 sm:pb-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
              >
                <p className="font-mono text-[10px] font-semibold tracking-[0.26em] text-blue-400 uppercase sm:text-xs">
                  AI/ML DEVELOPER
                </p>
                <h1 className="font-serif-display mt-1 text-3xl tracking-wider text-white uppercase sm:text-5xl">
                  MANAS GOYAL
                </h1>
              </motion.div>

              <motion.button
                type="button"
                onClick={onClose}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="pointer-events-auto group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#05070D] uppercase shadow-xl transition-transform hover:scale-[1.03] cursor-pointer"
              >
                <span>Enter Portfolio</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </motion.button>
            </div>

            {/* Thin Progress Bar */}
            <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/15">
              <div
                style={{ width: `${Math.round(progress * 100)}%` }}
                className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-400 transition-[width] duration-100"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
