"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = "Please add a brief subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please write a message of at least 10 characters.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmittedNote(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedNote(
      "Your message passed validation! Note: This static portfolio does not yet have a backend API or email delivery service (such as Resend, EmailJS, or Formspree) connected, so no email was transmitted. Please connect an email endpoint or reach out via LinkedIn/GitHub."
    );
  };

  const inputClasses =
    "w-full rounded-xl border border-white/10 bg-[#09090b] px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-all duration-300 hover:border-white/25 focus:border-red-500/60 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.12)] focus:outline-none";

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.07] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500/90" />
              <span className="font-mono text-[11px] tracking-[0.24em] text-zinc-400 uppercase">
                08 {"//"} CONTACT
              </span>
            </div>

            <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
              Let&apos;s build something intelligent together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Open to learning opportunities, AI &amp; Machine Learning
              collaborations, internships, and software development discussions.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#111114] px-4 py-3.5 text-sm text-zinc-200 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-red-500/45 hover:bg-[#151519] hover:text-white"
              >
                <span className="inline-flex items-center gap-3">
                  <GitHubIcon
                    size={17}
                    className="text-zinc-400 transition-colors duration-300 group-hover:text-red-400"
                  />
                  <span>GitHub · @manasgoyal99</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-400"
                />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#111114] px-4 py-3.5 text-sm text-zinc-200 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-red-500/45 hover:bg-[#151519] hover:text-white"
              >
                <span className="inline-flex items-center gap-3">
                  <LinkedInIcon
                    size={17}
                    className="text-zinc-400 transition-colors duration-300 group-hover:text-red-400"
                  />
                  <span>LinkedIn · Manas Goyal</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-400"
                />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#111114] px-4 py-3.5 text-sm text-zinc-200 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-red-500/45 hover:bg-[#151519] hover:text-white"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail
                    size={17}
                    className="shrink-0 text-zinc-400 transition-colors duration-300 group-hover:text-red-400"
                  />
                  <span className="break-all font-mono text-xs">
                    {PERSONAL_INFO.email}
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-400"
                />
              </a>

              <div className="flex items-center gap-2.5 px-1 pt-1 font-mono text-xs text-zinc-500">
                <MapPin size={14} className="text-red-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="hud-card rounded-[24px] p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.07] pb-4 font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                <span>DIRECT MESSAGE // FORM</span>
                <span className="inline-flex items-center gap-1.5 text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  CLIENT VALIDATED
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Your name"
                    className={inputClasses}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle size={12} />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className={inputClasses}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle size={12} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="Project collaboration, internship, or inquiry"
                  className={inputClasses}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle size={12} />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] tracking-[0.16em] text-zinc-400 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell me about your idea, role, or question..."
                  className={`${inputClasses} resize-none`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle size={12} />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-zinc-100 hover:shadow-[0_10px_28px_rgba(255,255,255,0.16)] cursor-pointer"
                >
                  <Send
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-600"
                  />
                  <span>Validate &amp; Preview Message</span>
                </button>
                <span className="font-mono text-[10px] text-zinc-500">
                  Client validation · Backend service needed to send
                </span>
              </div>

              {submittedNote && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-amber-400"
                  />
                  <span>{submittedNote}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
