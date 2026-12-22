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
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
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
  "What skills does he use?",
  "How can I contact Manas?",
];

function generateGroundedReply(query: string): Omit<ChatMessage, "id" | "role"> {
  const q = query.toLowerCase();

  for (const project of PROJECTS) {
    const titleLower = project.title.toLowerCase();
    const keywords = titleLower.split(/\s+/).filter((w) => w.length > 3);
    if (q.includes(titleLower) || keywords.some((kw) => q.includes(kw))) {
      return {
        text: `${project.title} (${project.category}): ${project.description} Stack: ${project.technologies.join(", ")}.`,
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
    q.includes("github")
  ) {
    return {
      text: `Manas's portfolio features ${PROJECTS.length} entries across Machine Learning, AI & GenAI, and Web Apps—including Stock Market Prediction, House Price Prediction, Student Pass/Fail Prediction, MediQueue, AI Voice Studio, and Five Star Hotel Management.`,
      links: [
        { label: "View Featured Projects", href: "#work" },
        { label: "GitHub (@manasgoyal99)", href: PERSONAL_INFO.github, external: true },
      ],
    };
  }

  if (
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("genai") ||
    q.includes("python")
  ) {
    const summary = SKILL_CATEGORIES.map(
      (cat) => `${cat.title}: ${cat.items.join(", ")}`
    ).join(" | ");
    return {
      text: `Core technical skills — ${summary}.`,
      links: [{ label: "View Skills Section", href: "#arsenal" }],
    };
  }

  if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
    return {
      text: "You can preview Manas Goyal's resume directly inside the portfolio using the Resume button in the navigation bar or Hero section.",
      links: [{ label: "About & CV", href: "#about" }],
    };
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("linkedin") ||
    q.includes("reach")
  ) {
    return {
      text: `Manas is based in ${PERSONAL_INFO.location}. Reach him via email at ${PERSONAL_INFO.email}, GitHub, or LinkedIn.`,
      links: [
        { label: "Email Manas", href: `mailto:${PERSONAL_INFO.email}` },
        { label: "LinkedIn Profile", href: PERSONAL_INFO.linkedin, external: true },
        { label: "Contact Form", href: "#contact" },
      ],
    };
  }

  return {
    text: `${PERSONAL_INFO.name} (${PERSONAL_INFO.role}) builds practical AI, Machine Learning, and Python applications. Ask about his featured projects, core technologies, or contact information!`,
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
      text: "Hi! Ask me about Manas Goyal's projects, core skills, resume, or contact details.",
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
            aria-label="Manas Goyal AI Assistant"
            className="mb-3 flex h-[450px] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-[24px] border border-[#0C2146]/15 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#090C16]/95"
          >
            <div className="flex items-center justify-between border-b border-[#0C2146]/10 px-4 py-3.5 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#104A9C]/10 text-[#104A9C] dark:bg-blue-500/15 dark:text-blue-400">
                  <Bot size={17} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#0C2146] dark:text-white">
                    Manas AI Assistant
                  </p>
                  <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    Portfolio Q&amp;A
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
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#104A9C]/10 text-[#104A9C] dark:bg-blue-500/15 dark:text-blue-400">
                      <Sparkles size={12} />
                    </span>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#104A9C] text-white dark:bg-white dark:text-[#05060B] font-medium"
                        : "border border-[#0C2146]/10 bg-[#EEF4FD] text-[#0C2146] dark:border-white/10 dark:bg-[#111524] dark:text-slate-200"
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
                            className="inline-flex items-center gap-1 rounded-full border border-[#104A9C]/25 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#104A9C] dark:border-white/20 dark:bg-[#05060B] dark:text-blue-300"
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

            <div className="border-t border-[#0C2146]/10 px-3 pt-2.5 pb-1 dark:border-white/10">
              <div className="flex gap-1.5 overflow-x-auto pb-2">
                {onOpenResume && (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenResume();
                    }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-blue-500/40 bg-blue-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#104A9C] dark:text-blue-300 cursor-pointer"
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
                    className="shrink-0 rounded-full border border-[#0C2146]/12 bg-[#EEF4FD] px-2.5 py-1 text-[10px] text-[#0C2146] dark:border-white/10 dark:bg-[#111524] dark:text-slate-300 cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>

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
                  placeholder="Ask about projects or skills..."
                  className="flex-1 rounded-xl border border-[#0C2146]/15 bg-[#EEF4FD] px-3 py-2 text-xs text-[#0C2146] placeholder:text-[#0C2146]/45 focus:border-[#104A9C] focus:outline-none dark:border-white/15 dark:bg-[#05060B] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-400"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#104A9C] text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-[#05060B] cursor-pointer"
                >
                  <Send size={13} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close AI Assistant" : "Open AI Assistant"}
        className="ml-auto flex items-center gap-2 rounded-full border border-[#104A9C]/25 bg-[#104A9C] px-4 py-3 text-xs font-semibold text-white shadow-xl transition-transform hover:scale-105 dark:border-white/20 dark:bg-white dark:text-[#05060B] cursor-pointer"
      >
        <Bot size={16} />
        <span>{open ? "Close AI" : "Ask Manas AI"}</span>
      </button>
    </div>
  );
}
