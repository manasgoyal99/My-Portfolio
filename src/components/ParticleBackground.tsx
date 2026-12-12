"use client";

import React from "react";

const PARTICLES = [
  { top: "8%", left: "12%", size: 1.5, duration: "13s", delay: "0s", opacity: 0.35 },
  { top: "14%", left: "78%", size: 2, duration: "16s", delay: "-3s", opacity: 0.25 },
  { top: "23%", left: "34%", size: 1, duration: "11s", delay: "-5s", opacity: 0.4 },
  { top: "29%", left: "91%", size: 1.5, duration: "15s", delay: "-2s", opacity: 0.3 },
  { top: "38%", left: "7%", size: 2, duration: "18s", delay: "-7s", opacity: 0.22 },
  { top: "44%", left: "58%", size: 1, duration: "14s", delay: "-4s", opacity: 0.35 },
  { top: "52%", left: "21%", size: 1.5, duration: "12s", delay: "-6s", opacity: 0.28 },
  { top: "61%", left: "83%", size: 1.5, duration: "17s", delay: "-1s", opacity: 0.32 },
  { top: "69%", left: "46%", size: 1, duration: "13s", delay: "-8s", opacity: 0.26 },
  { top: "74%", left: "14%", size: 2, duration: "15s", delay: "-2s", opacity: 0.22 },
  { top: "82%", left: "68%", size: 1.5, duration: "14s", delay: "-9s", opacity: 0.34 },
  { top: "89%", left: "29%", size: 1, duration: "16s", delay: "-4s", opacity: 0.3 },
  { top: "93%", left: "88%", size: 2, duration: "12s", delay: "-5s", opacity: 0.25 },
  { top: "18%", left: "49%", size: 1.5, duration: "19s", delay: "-10s", opacity: 0.2 },
  { top: "57%", left: "64%", size: 1, duration: "15s", delay: "-3s", opacity: 0.36 },
  { top: "35%", left: "42%", size: 1.5, duration: "17s", delay: "-6s", opacity: 0.24 },
];

export function ParticleBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle radial atmospheric depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.04) 0%, rgba(9,9,11,0) 52%)",
        }}
      />
      {/* Faint noise/dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Floating dust specks */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="particle-float absolute rounded-full bg-white"
          style={
            {
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              "--duration": p.duration,
              "--delay": p.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
