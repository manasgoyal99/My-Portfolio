"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { MGLogo } from "./MGLogo";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#arsenal" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  onOpenResume?: () => void;
  onReplayIntro?: () => void;
}

export function Navbar({ onOpenResume, onReplayIntro }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 210;

      let matched = "#top";
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href) as HTMLElement | null;
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            matched = item.href;
          }
        }
      }
      setActiveHref(matched);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#EEF4FD]/85 backdrop-blur-xl shadow-sm dark:bg-[#060913]/85 dark:border-b dark:border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Manas Goyal Home"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#104A9C] dark:focus-visible:ring-cyan-400"
        >
          <MGLogo />
        </a>

        {/* Centered Floating Pill Navigation with animated active underline/pill */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-[#0C2146]/10 bg-white/80 p-1.5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#0E162B]/85 dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)] lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`group relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#0C2146] dark:text-[#060913]"
                    : "text-[#0C2146]/75 hover:text-[#0C2146] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm dark:bg-gradient-to-r dark:from-cyan-300 dark:to-sky-300"
                  />
                )}
                <span>{item.label}</span>
                {!isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 bottom-1 left-3.5 h-px origin-left scale-x-0 bg-[#104A9C] transition-transform duration-200 group-hover:scale-x-100 dark:bg-cyan-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Replay Intro, Resume button, Let's Talk pill & Theme Toggle */}
        <div className="flex items-center gap-2">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay Cinematic Digital Pass Intro"
              className="hidden items-center gap-1.5 rounded-full border border-[#0C2146]/12 bg-white/80 px-3 py-2 font-mono text-[10px] font-medium text-[#0C2146] backdrop-blur-md transition-colors duration-250 hover:border-[#104A9C] hover:text-[#104A9C] dark:border-white/12 dark:bg-[#0E162B]/85 dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300 md:inline-flex cursor-pointer"
            >
              <span>Intro</span>
            </button>
          )}

          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden items-center gap-1.5 rounded-full border border-[#0C2146]/12 bg-white/80 px-3.5 py-2 text-xs font-medium text-[#0C2146] backdrop-blur-md transition-colors duration-250 hover:border-[#104A9C] hover:text-[#104A9C] dark:border-white/12 dark:bg-[#0E162B]/85 dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300 sm:inline-flex cursor-pointer"
            >
              <FileText size={13} />
              <span>Resume</span>
            </button>
          )}

          <a
            href="#contact"
            className="hidden rounded-full border border-[#0C2146]/12 bg-white/80 px-4 py-2 text-xs font-medium text-[#0C2146] shadow-sm backdrop-blur-md transition-colors duration-250 hover:bg-white dark:border-white/12 dark:bg-[#0E162B]/85 dark:text-[#F4F7FF] dark:hover:border-cyan-400/50 sm:inline-flex"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#104A9C] text-white shadow-md transition-transform duration-300 hover:scale-105 dark:bg-[#DFB963] dark:text-[#060913] cursor-pointer"
          >
            {isDark ? <Sun size={17} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0C2146]/15 bg-white/85 text-[#0C2146] dark:border-white/15 dark:bg-[#0E162B]/85 dark:text-[#F4F7FF] lg:hidden cursor-pointer"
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
            className="overflow-hidden border-b border-[#0C2146]/10 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#060913]/95 lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-6xl flex-col gap-1.5 px-5 py-4 sm:px-8"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href);
                      setMobileOpen(false);
                    }}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#104A9C]/10 text-[#104A9C] dark:bg-cyan-400/15 dark:text-cyan-300"
                        : "text-[#0C2146] hover:bg-[#EEF4FD] dark:text-slate-200 dark:hover:bg-[#0E162B]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              {onOpenResume && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="mt-1 flex items-center gap-2 rounded-xl border border-[#0C2146]/15 px-3.5 py-2.5 text-left text-sm font-medium text-[#104A9C] dark:border-white/10 dark:text-cyan-300 cursor-pointer"
                >
                  <FileText size={15} />
                  <span>Preview &amp; Download Resume</span>
                </button>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
