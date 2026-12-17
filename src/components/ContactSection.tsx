"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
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
      `Your fields passed validation, ${form.name.trim()}! However, this portfolio does not currently have a backend email service (such as Resend, Formspree, or a server API route) connected—so no email was sent automatically. Please connect a backend email integration or reach out directly at ${PERSONAL_INFO.email}.`
    );
  };

  const inputClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-500 focus:outline-none dark:border-slate-800 dark:bg-[#06080d] dark:text-white dark:placeholder:text-slate-600 dark:focus:border-sky-400";

  return (
    <section
      id="contact"
      className="relative border-t border-slate-200 py-24 dark:border-slate-800/70 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
              08 // Contact
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white sm:text-4xl">
              Let&apos;s connect and build something meaningful.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Open to internships, AI &amp; Machine Learning projects, technical
              discussions, and entry-level developer opportunities.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-card group flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-slate-200"
              >
                <span className="inline-flex items-center gap-3">
                  <GitHubIcon size={17} className="text-sky-600 dark:text-sky-400" />
                  <span>GitHub · @manasgoyal99</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-600 dark:text-slate-500 dark:group-hover:text-sky-400"
                />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-card group flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-slate-200"
              >
                <span className="inline-flex items-center gap-3">
                  <LinkedInIcon size={17} className="text-sky-600 dark:text-sky-400" />
                  <span>LinkedIn · Manas Goyal</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-600 dark:text-slate-500 dark:group-hover:text-sky-400"
                />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="arch-card group flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm text-slate-800 dark:text-slate-200"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail size={17} className="text-sky-600 dark:text-sky-400" />
                  <span className="font-mono text-xs">{PERSONAL_INFO.email}</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-600 dark:text-slate-500 dark:group-hover:text-sky-400"
                />
              </a>

              <div className="flex items-center gap-2 px-1 pt-1 font-mono text-xs text-slate-500">
                <MapPin size={13} className="text-sky-600 dark:text-sky-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="arch-card rounded-[24px] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-[11px] tracking-wider text-slate-600 uppercase dark:text-slate-400"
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
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500 dark:text-rose-400">
                      <AlertCircle size={12} />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-[11px] tracking-wider text-slate-600 uppercase dark:text-slate-400"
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
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500 dark:text-rose-400">
                      <AlertCircle size={12} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="mb-2 block font-mono text-[11px] tracking-wider text-slate-600 uppercase dark:text-slate-400"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project inquiry, internship, or collaboration"
                  className={inputClass}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500 dark:text-rose-400">
                    <AlertCircle size={12} />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-[11px] tracking-wider text-slate-600 uppercase dark:text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className={`${inputClass} resize-none`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500 dark:text-rose-400">
                    <AlertCircle size={12} />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-250 hover:-translate-y-0.5 hover:bg-sky-500 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 cursor-pointer"
                >
                  <Send size={15} />
                  <span>Send Message</span>
                </button>
                <span className="font-mono text-[10px] text-slate-500">
                  Client-side validation · Backend integration required to send
                </span>
              </div>

              {validationNotice && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-sky-500/30 bg-sky-500/10 p-4 text-xs leading-relaxed text-sky-900 dark:border-sky-400/30 dark:text-sky-100">
                  <Info size={16} className="mt-0.5 shrink-0 text-sky-600 dark:text-sky-400" />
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
