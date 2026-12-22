"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, RotateCcw, X } from "lucide-react";
import { MGLogo } from "./MGLogo";

const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Skills", href: "#arsenal" },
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
          ? "border-b border-white/[0.06] bg-[#060914]/88 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Manas Goyal Home"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <MGLogo />
        </a>

        {/* Minimal Centered Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0A1022]/90 p-1.5 backdrop-blur-xl lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#060914]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm"
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls (Theme toggle removed cleanly — fixed default blue palette) */}
        <div className="flex items-center gap-2">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay Intro Video"
              className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-[#0A1022]/90 px-3 py-2 font-mono text-[10px] font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-blue-400/60 md:inline-flex cursor-pointer"
            >
              <RotateCcw size={11} />
              <span>Replay Intro</span>
            </button>
          )}

          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-[#0A1022]/90 px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-blue-400/60 sm:inline-flex cursor-pointer"
            >
              <FileText size={13} />
              <span>Resume</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0A1022]/90 text-white lg:hidden cursor-pointer"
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
            className="overflow-hidden border-b border-white/10 bg-[#060914]/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-6xl flex-col gap-1.5 px-5 py-4 sm:px-8"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href);
                    setMobileOpen(false);
                  }}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-200 hover:bg-[#0A1022]"
                >
                  {item.label}
                </a>
              ))}

              {onReplayIntro && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReplayIntro();
                  }}
                  className="mt-1 flex items-center gap-2 rounded-xl border border-white/10 px-3.5 py-2.5 text-left text-sm font-medium text-blue-400 cursor-pointer"
                >
                  <RotateCcw size={15} />
                  <span>Replay Intro Video</span>
                </button>
              )}

              {onOpenResume && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="flex items-center gap-2 rounded-xl border border-white/10 px-3.5 py-2.5 text-left text-sm font-medium text-blue-400 cursor-pointer"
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
