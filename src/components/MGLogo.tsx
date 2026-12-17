import React from "react";

interface MGLogoProps {
  className?: string;
}

export function MGLogo({ className = "" }: MGLogoProps) {
  return (
    <span
      className={`group inline-flex items-center gap-3 select-none ${className}`}
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/90 transition-all duration-300 group-hover:border-sky-400/60 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.22)]">
        <svg
          width="22"
          height="16"
          viewBox="0 0 34 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="text-slate-100 transition-transform duration-300 group-hover:scale-105"
        >
          <path
            d="M2.5 20V4L9.5 14L16.5 4V20"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M31 7.5C29.7 5.3 27.6 4 25 4C21.1 4 19 6.9 19 12C19 17.1 21.1 20 25 20C28.4 20 31 17.8 31 14V12.2H25.8"
            stroke="#38bdf8"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-mono text-xs font-semibold tracking-[0.18em] text-slate-100 uppercase transition-colors group-hover:text-white">
          Manas Goyal
        </span>
        <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-sky-400/80 uppercase">
          AI &amp; GenAI Dev
        </span>
      </span>
    </span>
  );
}
