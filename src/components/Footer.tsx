import React from "react";
import { Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { MGLogo } from "./MGLogo";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="relative border-t border-[#0C2146]/10 bg-white/80 py-12 transition-colors duration-300 dark:border-white/10 dark:bg-[#080F1E]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#top" className="inline-block focus:outline-none">
            <MGLogo />
          </a>
          <p className="mt-2 font-mono text-xs text-[#0C2146]/70 dark:text-slate-400">
            MANAS GOYAL · Aspiring AI &amp; GenAI Developer ·{" "}
            {PERSONAL_INFO.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#0C2146]/75 dark:text-slate-300">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#104A9C] dark:hover:text-[#DFB963]"
          >
            <GitHubIcon size={14} />
            <span>GitHub</span>
          </a>
          <span className="opacity-30">|</span>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#104A9C] dark:hover:text-[#DFB963]"
          >
            <LinkedInIcon size={14} />
            <span>LinkedIn</span>
          </a>
          <span className="opacity-30">|</span>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#104A9C] dark:hover:text-[#DFB963]"
          >
            <Mail size={14} />
            <span>Email</span>
          </a>
        </div>

        <p className="font-mono text-xs text-[#0C2146]/60 dark:text-slate-400">
          Copyright 2026 Manas Goyal.
        </p>
      </div>
    </footer>
  );
}
