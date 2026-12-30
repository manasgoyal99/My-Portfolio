"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Info,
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
  const [validationNotice, setValidationNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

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
    const nextErrors = validate();
    setErrors(nextErrors);
    setValidationNotice(null);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setValidationNotice(
      `Your fields passed validation, ${form.name.trim()}. This portfolio does not currently have a backend email service (such as Resend, Formspree, or a server API route) connected, so no email was transmitted automatically. Please reach out directly at ${PERSONAL_INFO.email}.`
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/12 bg-[#06080F] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none";

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-7">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-sky-400 uppercase">
              CONTACT
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-white sm:text-5xl">
              Let&apos;s{" "}
              <span className="italic text-sky-400">Connect</span>
            </h2>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-7xl">
            06
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Open to internships, AI &amp; Machine Learning projects, technical
              collaborations, and entry-level Python / AI developer roles.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-card group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm text-white"
              >
                <span className="inline-flex items-center gap-3">
                  <GitHubIcon size={17} className="text-sky-400" />
                  <span>GitHub · @manasgoyal99</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400"
                />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-card group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm text-white"
              >
                <span className="inline-flex items-center gap-3">
                  <LinkedInIcon size={17} className="text-sky-400" />
                  <span>LinkedIn · Manas Goyal</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400"
                />
              </a>

              <div className="arch-card flex items-center justify-between gap-2 rounded-xl px-4 py-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex min-w-0 items-center gap-3 text-white hover:text-sky-300"
                >
                  <Mail size={17} className="shrink-0 text-sky-400" />
                  <span className="truncate font-mono text-xs">
                    {PERSONAL_INFO.email}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-[#06080F] px-2.5 py-1.5 font-mono text-[10px] text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={11} className="text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={11} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 px-1 pt-1 font-mono text-xs text-slate-400">
                <MapPin size={13} className="text-sky-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="arch-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-[11px] tracking-wider text-slate-400 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className={inputClass}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle size={12} />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-[11px] tracking-wider text-slate-400 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle size={12} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="mb-2 block font-mono text-[11px] tracking-wider text-slate-400 uppercase"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="Project inquiry, internship, or collaboration"
                  className={inputClass}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle size={12} />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-[11px] tracking-wider text-slate-400 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write your message here..."
                  className={`${inputClass} resize-none`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle size={12} />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-blue-500 cursor-pointer"
                >
                  <Send size={14} />
                  <span>Send Message</span>
                </button>
                <span className="font-mono text-[10px] text-slate-500">
                  Client-side validation · Direct email recommended
                </span>
              </div>

              {validationNotice && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-sky-400/30 bg-[#06080F] p-4 text-xs leading-relaxed text-slate-200">
                  <Info
                    size={16}
                    className="mt-0.5 shrink-0 text-sky-400"
                  />
                  <span>{validationNotice}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
