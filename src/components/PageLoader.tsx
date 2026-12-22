"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, SkipForward, Volume2, VolumeX } from "lucide-react";

interface PageLoaderProps {
  visible: boolean;
  onClose: () => void;
}

export function PageLoader({ visible, onClose }: PageLoaderProps) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const vid = videoRef.current;
    if (!vid) return;

    vid.currentTime = 0;

    if (prefersReduced) {
      vid.pause();
      return;
    }

    // Attempt full-screen autoplay with sound first
    vid.muted = false;
    vid
      .play()
      .then(() => {
        setIsMuted(false);
        setAutoplayBlocked(false);
        setIsPlaying(true);
      })
      .catch(() => {
        // Browser blocked unmuted autoplay -> start muted immediately so video auto-plays on entry,
        // and auto-unmute on the user's first tap/click anywhere
        vid.muted = true;
        setIsMuted(true);
        vid
          .play()
          .then(() => {
            setAutoplayBlocked(false);
            setIsPlaying(true);
          })
          .catch(() => {
            setAutoplayBlocked(true);
            setIsPlaying(false);
          });
      });
  }, [visible, prefersReduced]);

  // If browser forced muted autoplay, automatically enable sound on first pointer/key interaction
  useEffect(() => {
    if (!visible || !isMuted) return;
    const unlockSound = () => {
      const vid = videoRef.current;
      if (!vid) return;
      vid.muted = false;
      setIsMuted(false);
      if (vid.paused) {
        vid.play().catch(() => {});
      }
    };
    window.addEventListener("pointerdown", unlockSound, { once: true });
    return () => window.removeEventListener("pointerdown", unlockSound);
  }, [visible, isMuted]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, onClose]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      vid.muted = false;
      setIsMuted(false);
      vid
        .play()
        .then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        })
        .catch(() => {
          vid.muted = true;
          setIsMuted(true);
          vid.play().catch(() => {});
        });
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    const next = !vid.muted;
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
          key="manas-fullscreen-video-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Manas Goyal Intro Video"
          className="fixed inset-0 z-[80] overflow-hidden bg-[#040711] text-white"
        >
          {/* Edge-to-Edge Fullscreen Video (Zero Box, Centered on Subject & Hologram for Desktop & Mobile) */}
          <video
            ref={videoRef}
            src="/videos/manas-intro.mp4"
            autoPlay
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={onClose}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full object-cover object-[50%_22%] sm:object-[50%_28%]"
          />

          {/* Subtle top/bottom vignette keeping controls clean over full-bleed video */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 to-transparent"
          />

          {/* Top Overlay Controls */}
          <div className="pointer-events-none absolute top-0 right-0 left-0 z-30 mx-auto flex max-w-6xl items-center justify-between px-4 pt-4 sm:px-8 sm:pt-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-black/50 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-blue-300 uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span>MANAS GOYAL</span>
            </span>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Enable sound" : "Mute sound"}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 font-mono text-[10px] text-white backdrop-blur-md transition-colors hover:border-blue-400 cursor-pointer"
              >
                {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                <span className="hidden sm:inline">
                  {isMuted ? "Tap for Sound" : "Sound On"}
                </span>
              </button>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:border-blue-400 cursor-pointer"
              >
                {isPlaying ? <Pause size={13} /> : <Play size={13} />}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#040711] shadow-lg transition-transform hover:scale-[1.03] cursor-pointer"
              >
                <span>Skip Intro</span>
                <SkipForward size={12} />
              </button>
            </div>
          </div>

          {/* Center Play Button Fallback if Browser Blocks All Autoplay */}
          {autoplayBlocked && (
            <div className="absolute inset-0 z-25 flex items-center justify-center bg-black/50 backdrop-blur-xs">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-2.5 rounded-full bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-2xl transition-transform hover:scale-105 cursor-pointer"
              >
                <Play size={18} />
                <span>Play Intro With Sound</span>
              </button>
            </div>
          )}

          {/* Bottom Progress Bar */}
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-30 mx-auto flex max-w-6xl items-center gap-4 px-4 pb-5 sm:px-8 sm:pb-6">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/20">
              <div
                style={{ width: `${Math.round(progress * 100)}%` }}
                className="h-full bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400 transition-[width] duration-100"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              className="pointer-events-auto font-mono text-[10px] tracking-[0.18em] text-slate-200 uppercase hover:text-white cursor-pointer"
            >
              Enter →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
