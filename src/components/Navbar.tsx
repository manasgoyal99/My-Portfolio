"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MGLogo } from "./MGLogo";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "AI Development", href: "#ai-development" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
  { label: "Writing", href: "#writing" },
];

function HalfMoonIcon({ isDark }: { isDark: boolean }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`transition-transform duration-500 ease-out ${
        isDark ? "rotate-0" : "rotate-180"
      }`}
    >
      {/* Half-moon contrast icon matching modern architectural portfolios */}
      <circle
        cx="12"
        cy="12"
        r="8.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 3.5A8.5 8.5 0 0 0 12 20.5V3.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.06)] dark:border-slate-800/80 dark:bg-[#06080d]/85 dark:shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Manas Goyal Home"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <MGLogo />
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-slate-950 after:absolute after:right-0 after:-bottom-1 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-sky-500 after:transition-transform after:duration-250 hover:after:scale-x-100 dark:text-slate-400 dark:hover:text-white dark:after:bg-sky-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Half-Moon Theme Toggle + CTA + Mobile Menu */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-500/70 hover:text-sky-600 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-200 dark:shadow-none dark:hover:border-sky-400/70 dark:hover:text-sky-300 cursor-pointer"
          >
            <HalfMoonIcon isDark={isDark} />
          </button>

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full border border-sky-500/35 bg-sky-500/10 px-4 py-2 font-mono text-xs font-medium text-sky-700 transition-all duration-250 hover:-translate-y-0.5 hover:border-sky-500 hover:bg-sky-500 hover:text-white dark:border-sky-400/35 dark:bg-sky-400/10 dark:text-sky-300 dark:hover:border-sky-400 dark:hover:bg-sky-400 dark:hover:text-slate-950 sm:inline-flex"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white/90 text-slate-800 transition-colors hover:border-sky-500/60 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-white lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-slate-200 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-[#070a11]/95 lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 sm:px-8"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800/80">
                <a
                  href="#approach"
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-xs text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                >
                  Approach
                </a>
                <a
                  href="#arsenal"
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-xs text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                >
                  Arsenal
                </a>
                <a
                  href="#education"
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-xs text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
                >
                  Education
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
