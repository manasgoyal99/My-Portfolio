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
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const vid = videoRef.current;
    const bgVid = bgVideoRef.current;
    if (!vid) return;

    vid.currentTime = 0;
    if (bgVid) bgVid.currentTime = 0;

    if (prefersReduced) {
      vid.pause();
      if (bgVid) bgVid.pause();
      return;
    }

    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setAutoplayBlocked(false);
          setIsPlaying(true);
          bgVid?.play().catch(() => {});
        })
        .catch(() => {
          setAutoplayBlocked(true);
          setIsPlaying(false);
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

  const togglePlay = () => {
    const vid = videoRef.current;
    const bgVid = bgVideoRef.current;
    if (!vid) return;

    if (vid.paused) {
      vid
        .play()
        .then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
          bgVid?.play().catch(() => {});
        })
        .catch(() => {});
    } else {
      vid.pause();
      bgVid?.pause();
      setIsPlaying(false);
    }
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
          key="manas-video-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Manas Goyal Intro Video"
          className="fixed inset-0 z-[80] flex flex-col justify-between overflow-hidden bg-[#040711] text-white"
        >
          {/* Ambient Blurred Fill Video Layer on Wide Monitors */}
          <video
            ref={bgVideoRef}
            src="/videos/manas-intro.mp4"
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-3xl"
          />

          {/* Main Fullscreen Crisp Intro Video */}
          <div className="relative z-10 flex h-full w-full items-center justify-center">
            <video
              ref={videoRef}
              src="/videos/manas-intro.mp4"
              autoPlay
              muted={isMuted}
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onEnded={onClose}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="h-full w-full object-cover sm:max-w-[540px] sm:object-contain sm:drop-shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            />
          </div>

          {/* Top Controls Overlay */}
          <div className="pointer-events-none absolute top-0 right-0 left-0 z-30 mx-auto flex max-w-6xl items-center justify-between px-5 pt-5 sm:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-[#060914]/70 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-blue-300 uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span>MANAS GOYAL</span>
            </span>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/55 text-slate-200 backdrop-blur-md transition-colors hover:border-blue-400 cursor-pointer"
              >
                {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
              </button>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-md transition-colors hover:border-blue-400 cursor-pointer"
              >
                {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                <span>{isPlaying ? "Pause" : "Play"}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-mono text-[11px] font-semibold text-[#040711] shadow-lg transition-transform hover:scale-[1.03] cursor-pointer"
              >
                <span>Skip Intro</span>
                <SkipForward size={12} />
              </button>
            </div>
          </div>

          {/* Center Play Button Fallback if Browser Blocks Autoplay */}
          {autoplayBlocked && (
            <div className="absolute inset-0 z-25 flex items-center justify-center bg-black/45 backdrop-blur-xs">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-2.5 rounded-full bg-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-2xl transition-transform hover:scale-105 cursor-pointer"
              >
                <Play size={18} />
                <span>Play Intro Video</span>
              </button>
            </div>
          )}

          {/* Bottom Subtle Progress Bar */}
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-30 mx-auto flex max-w-6xl items-center gap-4 px-5 pb-6 sm:px-8">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/15">
              <div
                style={{ width: `${Math.round(progress * 100)}%` }}
                className="h-full bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400 transition-[width] duration-100"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              className="pointer-events-auto font-mono text-[10px] tracking-[0.18em] text-slate-300 uppercase hover:text-white cursor-pointer"
            >
              Enter →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
