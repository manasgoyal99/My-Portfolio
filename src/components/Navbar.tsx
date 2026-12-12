"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { MGLogo } from "./MGLogo";

const NAV_LINKS = [
  { label: "ABOUT ME", href: "#about" },
  { label: "WORK", href: "#work" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Manas Goyal Home"
          className="focus:outline-none"
        >
          <MGLogo />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link-underline font-mono text-[11px] tracking-[0.2em] text-zinc-400 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-white/20 bg-white/[0.03] px-5 py-2 font-mono text-[11px] tracking-[0.16em] text-zinc-100 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-red-500/60 hover:bg-red-500/10 hover:text-white hover:shadow-[0_0_22px_rgba(239,68,68,0.22)] sm:inline-flex"
          >
            LET&apos;S TALK
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition-all duration-300 hover:border-red-500/50 hover:text-white md:hidden cursor-pointer"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-white/10 bg-[#09090b]/95 px-6 py-5 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="font-mono text-xs tracking-[0.2em] text-zinc-300 transition-colors duration-200 hover:text-red-400"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#skills"
              onClick={handleLinkClick}
              className="font-mono text-xs tracking-[0.2em] text-zinc-400 transition-colors duration-200 hover:text-red-400"
            >
              SKILLS
            </a>
            <a
              href="#articles"
              onClick={handleLinkClick}
              className="font-mono text-xs tracking-[0.2em] text-zinc-400 transition-colors duration-200 hover:text-red-400"
            >
              NOTES
            </a>
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-2 inline-flex w-fit rounded-full border border-white/25 px-5 py-2 font-mono text-[11px] tracking-[0.16em] text-white transition-colors hover:border-red-500/60 hover:bg-red-500/10"
            >
              LET&apos;S TALK
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
