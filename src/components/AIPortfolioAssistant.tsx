"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  FileText,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  ARSENAL_CATEGORIES,
  EDUCATION_RECORDS,
  PERSONAL_INFO,
  PROJECTS,
} from "@/data/portfolio";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  links?: { label: string; href: string; external?: boolean }[];
}

const SUGGESTED_QUESTIONS = [
  "What projects has Manas built?",
  "Tell me about Stock Market Prediction",
  "What AI & GenAI skills does he know?",
  "Where does Manas study & train?",
  "How can I contact Manas?",
];

function generateGroundedReply(query: string): Omit<ChatMessage, "id" | "role"> {
  const q = query.toLowerCase();

  // Check for specific project matches first
  for (const project of PROJECTS) {
    const titleLower = project.title.toLowerCase();
    const keywords = titleLower.split(/\s+/).filter((w) => w.length > 3);
    if (
      q.includes(titleLower) ||
      keywords.some((kw) => q.includes(kw))
    ) {
      return {
        text: `${project.title} (${project.category}): ${project.description} Problem it solves: ${project.problemSolved} Stack: ${project.technologies.join(", ")}.`,
        links: project.githubUrl
          ? [
              {
                label: `Open ${project.title} on GitHub`,
                href: project.githubUrl,
                external: true,
              },
            ]
          : undefined,
      };
    }
  }

  if (
    q.includes("project") ||
    q.includes("build") ||
    q.includes("work") ||
    q.includes("github") ||
    q.includes("repo")
  ) {
    const mlNames = PROJECTS.filter((p) => p.smartFilters.includes("ML"))
      .map((p) => p.title)
      .join(", ");
    const otherNames = PROJECTS.filter((p) => !p.smartFilters.includes("ML"))
      .map((p) => p.title)
      .join(", ");
    return {
      text: `Manas has built ${PROJECTS.length} documented projects across ML, GenAI, and Python Web Apps. ML builds: ${mlNames}. AI & Web apps: ${otherNames}. Click any circle in the Orbital Project Constellation to view full details.`,
      links: [
        { label: "Jump to Project Orbit", href: "#work" },
        {
          label: "GitHub (@manasgoyal99)",
          href: PERSONAL_INFO.github,
          external: true,
        },
      ],
    };
  }

  if (
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("genai") ||
    q.includes("deep learning") ||
    q.includes("langchain") ||
    q.includes("rag") ||
    q.includes("python")
  ) {
    const summary = ARSENAL_CATEGORIES.map(
      (cat) => `${cat.title}: ${cat.skills.map((s) => s.name).join(", ")}`
    ).join(" | ");
    return {
      text: `Manas's technical stack covers 5 core areas — ${summary}.`,
      links: [{ label: "View Technical Skills", href: "#arsenal" }],
    };
  }

  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("degree") ||
    q.includes("bca") ||
    q.includes("study") ||
    q.includes("train") ||
    q.includes("excellence")
  ) {
    return {
      text: EDUCATION_RECORDS.map(
        (r) => `${r.degree} at ${r.institution} (${r.location}): ${r.details}`
      ).join(" "),
      links: [{ label: "See Education & Timeline", href: "#education" }],
    };
  }

  if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
    return {
      text: `You can preview Manas Goyal's complete resume directly in this portfolio and download a formatted copy using the Resume button in the top navigation bar or Hero section.`,
      links: [{ label: "Scroll to About & Resume", href: "#about" }],
    };
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("hire") ||
    q.includes("linkedin") ||
    q.includes("reach")
  ) {
    return {
      text: `Manas is based in ${PERSONAL_INFO.location} (from Haryana) and open to AI/ML internships and developer opportunities. Reach him via email at ${PERSONAL_INFO.email}, GitHub, or LinkedIn.`,
      links: [
        { label: "Email Manas", href: `mailto:${PERSONAL_INFO.email}` },
        {
          label: "LinkedIn Profile",
          href: PERSONAL_INFO.linkedin,
          external: true,
        },
        { label: "Go to Contact Form", href: "#contact" },
      ],
    };
  }

  return {
    text: `${PERSONAL_INFO.name} is an ${PERSONAL_INFO.role.toLowerCase()} from Haryana studying BCA at MRSPTU Bathinda. Ask about his 6 projects (like Stock Market Prediction or AI Voice Studio), skills (ML, DL, GenAI, Python), education, resume, or contact links!`,
    links: [
      { label: "Explore Projects", href: "#work" },
      { label: "View Skills", href: "#arsenal" },
    ],
  };
}

interface AIPortfolioAssistantProps {
  onOpenResume?: () => void;
}

export function AIPortfolioAssistant({
  onOpenResume,
}: AIPortfolioAssistantProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I am Manas Goyal's AI Portfolio Assistant. Ask me about his Machine Learning, Deep Learning, or GenAI skills, real GitHub projects, education, or resume.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendPrompt = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = generateGroundedReply(clean);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: clean },
      { id: `a-${Date.now() + 1}`, role: "assistant", ...reply },
    ]);
    setInput("");
  };

  return (
    <div className="fixed right-5 bottom-5 z-40 sm:right-7 sm:bottom-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-label="Manas Goyal AI Portfolio Assistant"
            className="mb-3 flex h-[470px] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-[24px] border border-[#0C2146]/15 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-cyan-400/25 dark:bg-[#080E1E]/95"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#0C2146]/10 px-4 py-3.5 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#104A9C]/10 text-[#104A9C] dark:bg-cyan-400/15 dark:text-cyan-300">
                  <Bot size={17} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#0C2146] dark:text-[#F4F7FF]">
                    Manas AI Assistant
                  </p>
                  <p className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                    Grounded in portfolio data · Offline-ready
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0C2146]/12 text-[#0C2146]/70 hover:text-[#0C2146] dark:border-white/10 dark:text-slate-300 dark:hover:text-white cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            {/* Message Feed */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto p-4 text-xs"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#104A9C]/10 text-[#104A9C] dark:bg-cyan-400/15 dark:text-cyan-300">
                      <Sparkles size={12} />
                    </span>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#104A9C] text-white dark:bg-cyan-400 dark:text-[#060913] font-medium"
                        : "border border-[#0C2146]/10 bg-[#EEF4FD] text-[#0C2146] dark:border-white/10 dark:bg-[#0F172E] dark:text-slate-200"
                    }`}
                  >
                    <p>{msg.text}</p>

                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {msg.links.map((lnk) => (
                          <a
                            key={lnk.label}
                            href={lnk.href}
                            target={lnk.external ? "_blank" : undefined}
                            rel={lnk.external ? "noopener noreferrer" : undefined}
                            onClick={() => {
                              if (!lnk.external && lnk.href.startsWith("#")) {
                                setOpen(false);
                              }
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-[#104A9C]/25 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#104A9C] hover:border-[#104A9C] dark:border-cyan-400/35 dark:bg-[#060913] dark:text-cyan-300"
                          >
                            <span>{lnk.label}</span>
                            {lnk.external && <ArrowUpRight size={10} />}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  {msg.role === "user" && (
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-slate-200">
                      <User size={12} />
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Suggested Prompt Chips & Resume Trigger */}
            <div className="border-t border-[#0C2146]/10 px-3 pt-2.5 pb-1 dark:border-white/10">
              <div className="flex gap-1.5 overflow-x-auto pb-2">
                {onOpenResume && (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenResume();
                    }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#104A9C] dark:text-cyan-300 cursor-pointer"
                  >
                    <FileText size={10} />
                    <span>Resume</span>
                  </button>
                )}
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendPrompt(q)}
                    className="shrink-0 rounded-full border border-[#0C2146]/12 bg-[#EEF4FD] px-2.5 py-1 text-[10px] text-[#0C2146] transition-colors hover:border-[#104A9C] dark:border-white/10 dark:bg-[#0F172E] dark:text-slate-300 dark:hover:border-cyan-400/50 cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input Row */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendPrompt(input);
                }}
                className="flex items-center gap-2 pb-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about skills, projects, education..."
                  className="flex-1 rounded-xl border border-[#0C2146]/15 bg-[#EEF4FD] px-3 py-2 text-xs text-[#0C2146] placeholder:text-[#0C2146]/45 focus:border-[#104A9C] focus:outline-none dark:border-white/15 dark:bg-[#060913] dark:text-[#F4F7FF] dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#104A9C] text-white transition-opacity hover:opacity-90 dark:bg-cyan-400 dark:text-[#060913] cursor-pointer"
                >
                  <Send size={13} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close AI Portfolio Assistant" : "Open AI Portfolio Assistant"}
        className="ml-auto flex items-center gap-2 rounded-full border border-[#104A9C]/25 bg-[#104A9C] px-4 py-3 text-xs font-semibold text-white shadow-xl transition-transform hover:scale-105 dark:border-cyan-300/40 dark:bg-gradient-to-r dark:from-cyan-400 dark:to-sky-400 dark:text-[#060913] cursor-pointer"
      >
        <Bot size={16} />
        <span>{open ? "Close AI" : "Ask Manas AI"}</span>
      </button>
    </div>
  );
}
