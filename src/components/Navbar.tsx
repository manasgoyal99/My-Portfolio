"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { MGLogo } from "./MGLogo";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "AI Dev", href: "#ai-development" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
  { label: "Writing", href: "#writing" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#work");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href) as HTMLElement | null;
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveHref(item.href);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#EEF4FD]/85 backdrop-blur-xl shadow-sm dark:bg-[#0B1324]/85"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Manas Goyal Home"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#104A9C] dark:focus-visible:ring-[#DFB963]"
        >
          <MGLogo />
        </a>

        {/* Centered Floating Pill Navigation (Exact Match to Reference Screenshots) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-[#0C2146]/10 bg-white/75 p-1.5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#101C33]/85 dark:shadow-none lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white text-[#0C2146] shadow-sm dark:bg-[#F6F2E9] dark:text-[#0B1324]"
                    : "text-[#0C2146]/75 hover:text-[#0C2146] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Contact Pill + Exact Gold/Cobalt Theme Toggle Circle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="hidden rounded-full border border-[#0C2146]/10 bg-white/80 px-4 py-2 text-xs font-medium text-[#0C2146] shadow-sm backdrop-blur-md transition-all duration-250 hover:bg-white dark:border-white/10 dark:bg-[#101C33]/85 dark:text-[#F6F2E9] dark:hover:bg-[#172645] sm:inline-flex"
          >
            Let&apos;s Talk
          </a>

          {/* Exact Match to Reference Toggle: Gold Circle w/ Sun in Dark Mode, Royal Blue Circle w/ Half-Moon in Light Mode */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#104A9C] text-white shadow-md transition-all duration-300 hover:scale-105 dark:bg-[#DFB963] dark:text-[#0B1324] cursor-pointer"
          >
            {isDark ? <Sun size={17} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0C2146]/15 bg-white/85 text-[#0C2146] dark:border-white/15 dark:bg-[#101C33]/85 dark:text-[#F6F2E9] lg:hidden cursor-pointer"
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
            className="overflow-hidden border-b border-[#0C2146]/10 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B1324]/95 lg:hidden"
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
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#0C2146] hover:bg-[#EEF4FD] dark:text-slate-200 dark:hover:bg-[#101C33]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
