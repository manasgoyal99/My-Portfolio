"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Play, SkipForward, Volume2 } from "lucide-react";

interface PageLoaderProps {
  visible: boolean;
  onClose: () => void;
}

export function PageLoader({ visible, onClose }: PageLoaderProps) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  const [isMutedByBrowser, setIsMutedByBrowser] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const vid = videoRef.current;
    const bgVid = bgVideoRef.current;
    if (!vid) return;

    vid.currentTime = 0;
    if (bgVid) {
      bgVid.currentTime = 0;
      bgVid.muted = true;
    }

    if (prefersReduced) {
      vid.pause();
      bgVid?.pause();
      return;
    }

    // Attempt unmuted playback by default on every load/refresh
    vid.muted = false;
    vid
      .play()
      .then(() => {
        setIsMutedByBrowser(false);
        setAutoplayBlocked(false);
        bgVid?.play().catch(() => {});
      })
      .catch(() => {
        // Browser policy blocked unmuted autoplay before interaction:
        // Start muted video immediately so intro visuals never freeze, and unlock audio on first tap anywhere
        vid.muted = true;
        setIsMutedByBrowser(true);
        vid
          .play()
          .then(() => {
            setAutoplayBlocked(false);
            bgVid?.play().catch(() => {});
          })
          .catch(() => {
            setAutoplayBlocked(true);
          });
      });
  }, [visible, prefersReduced]);

  // Unlock sound automatically on first tap/click/key anywhere on screen if browser blocked unmuted autoplay
  useEffect(() => {
    if (!visible || !isMutedByBrowser) return;

    const unlockSound = () => {
      const vid = videoRef.current;
      if (!vid) return;
      vid.muted = false;
      setIsMutedByBrowser(false);
      if (vid.paused) {
        vid.play().catch(() => {});
      }
    };

    window.addEventListener("pointerdown", unlockSound, { once: true });
    window.addEventListener("touchstart", unlockSound, { once: true });
    window.addEventListener("keydown", unlockSound, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlockSound);
      window.removeEventListener("touchstart", unlockSound);
      window.removeEventListener("keydown", unlockSound);
    };
  }, [visible, isMutedByBrowser]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, onClose]);

  const handlePlayWithSound = () => {
    const vid = videoRef.current;
    const bgVid = bgVideoRef.current;
    if (!vid) return;
    vid.muted = false;
    vid
      .play()
      .then(() => {
        setIsMutedByBrowser(false);
        setAutoplayBlocked(false);
        bgVid?.play().catch(() => {});
      })
      .catch(() => {
        vid.muted = true;
        setIsMutedByBrowser(true);
        vid.play().catch(() => {});
      });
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
          {/* Blurred Ambient Same-Video Layer filling extra vertical/horizontal space smoothly on mobile */}
          <video
            ref={bgVideoRef}
            src="/videos/manas-intro.mp4"
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-3xl"
          />

          {/* Video-Only Smooth Fade In (No Poster Image!) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative z-10 flex h-full w-full items-center justify-center"
          >
            <video
              ref={videoRef}
              src="/videos/manas-intro.mp4"
              autoPlay
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onEnded={onClose}
              className="h-full w-full object-contain"
            />
          </motion.div>

          {/* Subtle Top/Bottom Cinematic Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 70%, rgba(5,7,13,0.92) 100%)",
            }}
          />

          {/* Top Bar: Subtle Audio Status (only if browser muted autoplay) + Visible SKIP INTRO */}
          <div className="pointer-events-none absolute top-0 right-0 left-0 z-30 mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 pt-4 sm:px-8 sm:pt-5">
            {isMutedByBrowser ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-black/65 px-3 py-1.5 font-mono text-[10px] text-blue-300 backdrop-blur-md">
                <Volume2 size={12} />
                <span>Tap anywhere for sound</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-black/50 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-blue-300 uppercase backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span>AI/ML STUDIO</span>
              </span>
            )}

            <button
              type="button"
              onClick={onClose}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-md transition-colors hover:border-blue-400 hover:bg-blue-500 sm:px-4 sm:py-2 sm:text-[11px] cursor-pointer"
            >
              <span>Skip Intro</span>
              <SkipForward size={12} />
            </button>
          </div>

          {/* Center Play Button Fallback only if Browser Blocks All Autoplay */}
          {autoplayBlocked && (
            <div className="absolute inset-0 z-35 flex items-center justify-center bg-black/55 backdrop-blur-xs">
              <button
                type="button"
                onClick={handlePlayWithSound}
                className="inline-flex items-center gap-2.5 rounded-full bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-2xl transition-transform hover:scale-105 cursor-pointer"
              >
                <Play size={18} />
                <span>Play Intro Video</span>
              </button>
            </div>
          )}

          {/* Bottom Identity Overlay + ENTER PORTFOLIO */}
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-30 mx-auto max-w-6xl px-4 pb-5 sm:px-8 sm:pb-8">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3 }}
              >
                <p className="font-mono text-[10px] font-semibold tracking-[0.24em] text-blue-400 uppercase sm:text-xs">
                  AI/ML DEVELOPER
                </p>
                <h1 className="font-serif-display mt-0.5 text-2xl tracking-wider text-white uppercase sm:mt-1 sm:text-5xl">
                  MANAS GOYAL
                </h1>
              </motion.div>

              <motion.button
                type="button"
                onClick={onClose}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.45 }}
                className="pointer-events-auto group inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#05070D] uppercase shadow-xl transition-transform hover:scale-[1.03] sm:px-5 sm:py-2.5 sm:text-[11px] cursor-pointer"
              >
                <span>Enter Portfolio</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </motion.button>
            </div>

            <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-white/15 sm:mt-4">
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
