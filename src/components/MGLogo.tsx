import React from "react";

interface MGLogoProps {
  className?: string;
}

export function MGLogo({ className = "" }: MGLogoProps) {
  return (
    <span className={`group inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="24"
        viewBox="0 0 46 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:scale-105"
      >
        <path
          d="M3 24V4L12 17L21 4V24"
          className="stroke-slate-100"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42 8.5C40.2 5.7 37.3 4 33.8 4C28.5 4 25.5 7.9 25.5 14C25.5 20.1 28.5 24 33.8 24C38.5 24 42 20.9 42 15.8V14.2H34.5"
          stroke="#38BDF8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="hidden font-mono text-xs font-medium tracking-tight text-slate-300 transition-colors group-hover:text-white sm:inline">
        manas.dev
      </span>
    </span>
  );
}
