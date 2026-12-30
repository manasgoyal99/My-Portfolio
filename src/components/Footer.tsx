import React from "react";
import { Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { MGLogo } from "./MGLogo";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#06080F] py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#top" className="inline-block focus:outline-none">
            <MGLogo />
          </a>
          <p className="mt-2 font-mono text-xs text-slate-400">
            MANAS GOYAL · AI/ML, Python &amp; GenAI Developer ·{" "}
            {PERSONAL_INFO.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-300">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-400"
          >
            <GitHubIcon size={14} />
            <span>GitHub</span>
          </a>
          <span className="opacity-30">|</span>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-400"
          >
            <LinkedInIcon size={14} />
            <span>LinkedIn</span>
          </a>
          <span className="opacity-30">|</span>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-400"
          >
            <Mail size={14} />
            <span>Email</span>
          </a>
        </div>

        <p className="font-mono text-xs text-slate-500">
          © 2026 Manas Goyal
        </p>
      </div>
    </footer>
  );
}
