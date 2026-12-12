import React from "react";

interface MGLogoProps {
  className?: string;
}

export function MGLogo({ className = "" }: MGLogoProps) {
  return (
    <span
      className={`group inline-flex items-center gap-2.5 select-none ${className}`}
    >
      {/* Minimalist MG monogram — clean vector geometry, subtle crimson-white hover */}
      <svg
        width="30"
        height="22"
        viewBox="0 0 34 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="text-zinc-100 transition-transform duration-300 ease-out group-hover:scale-[1.05]"
      >
        <path
          d="M2.5 20V4L9.5 14L16.5 4V20"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-300 group-hover:stroke-white"
        />
        <path
          d="M31 7.5C29.7 5.3 27.6 4 25 4C21.1 4 19 6.9 19 12C19 17.1 21.1 20 25 20C28.4 20 31 17.8 31 14V12.2H25.8"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-300 group-hover:stroke-red-400"
        />
      </svg>
      <span className="h-3.5 w-px bg-white/15 transition-colors duration-300 group-hover:bg-red-500/60" />
      <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-zinc-200 transition-colors duration-300 group-hover:text-white uppercase">
        MANAS GOYAL
      </span>
    </span>
  );
}
