"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Mail, MapPin, Printer, X } from "lucide-react";
import {
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function buildPrintableHtml(): string {
  const skillRows = SKILL_CATEGORIES.map(
    (c) =>
      `<p style="margin:4px 0;font-size:13px;"><strong>${c.title}:</strong> ${c.items.join(
        ", "
      )}</p>`
  ).join("");

  const projectRows = PROJECTS.filter((p) => p.status === "Completed")
    .map(
      (p) => `
      <div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <strong style="font-size:14px;">${p.title} · <span style="font-weight:normal;color:#475569;">${p.subtitle}</span></strong>
          <a href="${p.githubUrl ?? "#"}" style="font-size:11px;color:#1d4ed8;">GitHub Repo</a>
        </div>
        <p style="margin:3px 0;font-size:12.5px;color:#334155;">${p.description}</p>
        <p style="margin:0;font-size:11.5px;color:#475569;"><strong>Tech:</strong> ${p.technologies.join(", ")}</p>
      </div>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Manas Goyal - AI/ML Developer Resume</title>
  <style>
    body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; color: #0f172a; max-width: 800px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
    h1 { margin: 0; font-size: 28px; letter-spacing: -0.02em; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.12em; color: #1d4ed8; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 20px; }
    a { color: #1d4ed8; text-decoration: none; }
    @media print { body { margin: 12px auto; } }
  </style>
</head>
<body>
  <header>
    <h1>${PERSONAL_INFO.name}</h1>
    <p style="margin:4px 0;font-size:14px;font-weight:600;color:#1d4ed8;">${PERSONAL_INFO.role}</p>
    <p style="margin:4px 0;font-size:12.5px;color:#334155;">
      ${PERSONAL_INFO.location} · ${PERSONAL_INFO.email} ·
      <a href="${PERSONAL_INFO.github}">GitHub</a> ·
      <a href="${PERSONAL_INFO.linkedin}">LinkedIn</a>
    </p>
  </header>
  <h2>Profile Summary</h2>
  <p style="font-size:13px;">${PERSONAL_INFO.intro}</p>
  <h2>Education & Training</h2>
  <p style="margin:4px 0;font-size:13px;"><strong>${PERSONAL_INFO.degree}</strong> — ${PERSONAL_INFO.university}</p>
  <p style="margin:4px 0;font-size:13px;"><strong>Training:</strong> ${PERSONAL_INFO.training}</p>
  <h2>Technical Skills</h2>
  ${skillRows}
  <h2>Projects</h2>
  ${projectRows}
</body>
</html>`;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const handleDownloadHtml = () => {
    const html = buildPrintableHtml();
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Manas_Goyal_AI_ML_Resume.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const win = window.open("", "_blank", "width=880,height=720");
    if (!win) {
      handleDownloadHtml();
      return;
    }
    win.document.write(buildPrintableHtml());
    win.document.close();
    win.focus();
    win.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Manas Goyal Resume Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0B101C] p-6 text-white shadow-2xl sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-sky-400 uppercase">
                RESUME PREVIEW
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#06080F] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400 hover:text-white cursor-pointer"
                >
                  <Printer size={13} />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-1.5 text-xs font-semibold text-[#06080F] transition-colors hover:bg-slate-200 cursor-pointer"
                >
                  <Download size={13} />
                  <span>Download Resume</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-white hover:text-white cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-white">
                  {PERSONAL_INFO.name}
                </h2>
                <p className="mt-1 font-mono text-xs font-semibold tracking-[0.16em] text-sky-400 uppercase">
                  {PERSONAL_INFO.role}
                </p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} />
                    {PERSONAL_INFO.location}
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-1 hover:text-sky-300"
                  >
                    <Mail size={12} />
                    {PERSONAL_INFO.email}
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-sky-300"
                  >
                    GitHub <ArrowUpRight size={11} />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-sky-300"
                  >
                    LinkedIn <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-sky-400 uppercase">
                  SUMMARY
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {PERSONAL_INFO.intro}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-sky-400 uppercase">
                  EDUCATION &amp; TRAINING
                </p>
                <p className="mt-2 text-xs text-slate-200">
                  <strong className="text-white">{PERSONAL_INFO.degree}</strong>{" "}
                  — {PERSONAL_INFO.university}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {PERSONAL_INFO.training}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-sky-400 uppercase">
                  TECHNICAL SKILLS
                </p>
                <div className="mt-2.5 space-y-2 text-xs">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                      <span className="font-semibold text-white">
                        {cat.title}:{" "}
                      </span>
                      <span className="text-slate-300">
                        {cat.items.join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-sky-400 uppercase">
                  FEATURED PROJECTS
                </p>
                <div className="mt-2.5 space-y-3">
                  {PROJECTS.filter((p) => p.status === "Completed").map(
                    (project) => (
                      <div
                        key={project.id}
                        className="rounded-xl border border-white/10 bg-[#06080F] p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-white">
                            {project.title} ·{" "}
                            <span className="font-normal text-slate-400">
                              {project.subtitle}
                            </span>
                          </p>
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[10px] text-sky-400 hover:underline"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight size={10} />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-slate-300">
                          {project.description}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
