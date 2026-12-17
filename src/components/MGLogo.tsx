import React from "react";

interface MGLogoProps {
  className?: string;
}

export function MGLogo({ className = "" }: MGLogoProps) {
  return (
    <span className={`group inline-flex items-center select-none ${className}`}>
      <svg
        width="44"
        height="28"
        viewBox="0 0 46 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:scale-105"
      >
        {/* Sharp geometric M + G monogram matching the VG style in screenshots */}
        <path
          d="M3 24V4L12 17L21 4V24"
          className="stroke-[#0C2146] dark:stroke-[#F6F2E9]"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42 8.5C40.2 5.7 37.3 4 33.8 4C28.5 4 25.5 7.9 25.5 14C25.5 20.1 28.5 24 33.8 24C38.5 24 42 20.9 42 15.8V14.2H34.5"
          stroke="url(#mgGradient)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="mgGradient"
            x1="25.5"
            y1="4"
            x2="42"
            y2="24"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}
