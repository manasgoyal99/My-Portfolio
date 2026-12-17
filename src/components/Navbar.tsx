"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MGLogo } from "./MGLogo";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "AI Development", href: "#ai-development" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
  { label: "Writing", href: "#writing" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-800/80 bg-[#06080d]/85 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Manas Goyal Home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xl"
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
              className="relative text-sm font-medium text-slate-400 transition-colors duration-200 hover:text-white after:absolute after:right-0 after:-bottom-1 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-sky-400 after:transition-transform after:duration-250 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-2 font-mono text-xs font-medium text-sky-300 transition-all duration-250 hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-400 hover:text-slate-950 sm:inline-flex"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white lg:hidden cursor-pointer"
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
            className="overflow-hidden border-b border-slate-800 bg-[#070a11]/95 backdrop-blur-xl lg:hidden"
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
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 border-t border-slate-800/80 pt-3 flex items-center justify-between gap-3">
                <a
                  href="#approach"
                  onClick={() => setMobileOpen(false)}
                  className="text-xs font-mono text-slate-400 hover:text-sky-400"
                >
                  Approach
                </a>
                <a
                  href="#arsenal"
                  onClick={() => setMobileOpen(false)}
                  className="text-xs font-mono text-slate-400 hover:text-sky-400"
                >
                  Arsenal
                </a>
                <a
                  href="#education"
                  onClick={() => setMobileOpen(false)}
                  className="text-xs font-mono text-slate-400 hover:text-sky-400"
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
