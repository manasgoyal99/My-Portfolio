import React from "react";
import { MGLogo } from "./MGLogo";
import { PERSONAL_INFO } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#070709] py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <a href="#top" className="inline-block focus:outline-none">
            <MGLogo />
          </a>
          <p className="font-mono text-[11px] text-zinc-500">
            {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase"
        >
          <a
            href="#about"
            className="nav-link-underline hover:text-white"
          >
            About
          </a>
          <a
            href="#skills"
            className="nav-link-underline hover:text-white"
          >
            Skills
          </a>
          <a
            href="#work"
            className="nav-link-underline hover:text-white"
          >
            Work
          </a>
          <a
            href="#experience"
            className="nav-link-underline hover:text-white"
          >
            Timeline
          </a>
          <a
            href="#articles"
            className="nav-link-underline hover:text-white"
          >
            Notes
          </a>
          <a
            href="#contact"
            className="nav-link-underline hover:text-white"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/45 hover:bg-red-500/[0.08] hover:text-white"
          >
            <GitHubIcon size={16} />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/45 hover:bg-red-500/[0.08] hover:text-white"
          >
            <LinkedInIcon size={16} />
          </a>
          <span className="ml-2 font-mono text-[11px] text-zinc-500">
            © 2026 {PERSONAL_INFO.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
