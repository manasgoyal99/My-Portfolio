"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const emptySubscribe = () => () => {};

function getFinePointerSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

export function InteractiveCursorSystem() {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    emptySubscribe,
    getFinePointerSnapshot,
    () => false
  );
  const enabled = isFinePointer && !prefersReduced;

  const [label, setLabel] = useState<string | null>(null);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-ready");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${Math.round(
          targetX - 4
        )}px, ${Math.round(targetY - 4)}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${Math.round(
          targetX - 240
        )}px, ${Math.round(targetY - 240)}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const customLabelEl = target.closest("[data-cursor-label]");
        const nextLabel = customLabelEl?.getAttribute("data-cursor-label") ?? null;
        setLabel(nextLabel);

        const interactive = Boolean(
          target.closest(
            "a, button, input, textarea, [role='button'], [data-cursor-label]"
          )
        );
        setIsHoveringInteractive(interactive);
      }
    };

    const onMouseDown = () => setIsPointerDown(true);
    const onMouseUp = () => setIsPointerDown(false);

    const animate = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${Math.round(
          ringX - 20
        )}px, ${Math.round(ringY - 20)}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove("custom-cursor-ready");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      {/* Ambient cursor-following gradient light */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-[480px] w-[480px] rounded-full opacity-35 dark:opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.14) 0%, rgba(139,92,246,0.08) 38%, rgba(0,0,0,0) 70%)",
          willChange: "transform",
        }}
      />

      {/* Outer trailing cursor ring */}
      <div
        ref={ringRef}
        className="absolute top-0 left-0 flex h-10 w-10 items-center justify-center will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
            label
              ? "h-16 w-16 border-cyan-400/80 bg-cyan-500/15 backdrop-blur-xs"
              : isHoveringInteractive
              ? "h-11 w-11 border-cyan-400/75 bg-cyan-400/10"
              : "h-9 w-9 border-[#104A9C]/55 dark:border-cyan-300/45"
          } ${isPointerDown ? "scale-90" : "scale-100"}`}
        >
          {label && (
            <span className="font-mono text-[9px] font-bold tracking-wider text-cyan-200 uppercase">
              {label}
            </span>
          )}
        </div>
      </div>

      {/* Crisp center dot */}
      <div
        ref={dotRef}
        className={`absolute top-0 left-0 h-2 w-2 rounded-full transition-opacity duration-150 will-change-transform ${
          label
            ? "opacity-0"
            : "bg-[#104A9C] dark:bg-cyan-300 shadow-[0_0_10px_rgba(56,189,248,0.85)]"
        }`}
      />
    </div>
  );
}
