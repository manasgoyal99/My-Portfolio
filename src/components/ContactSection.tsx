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
    "w-full rounded-xl border border-[#0C2146]/15 bg-[#EEF4FD]/60 px-4 py-3 text-sm text-[#0C2146] placeholder:text-[#0C2146]/40 transition-colors focus:border-[#104A9C] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-[#F6F2E9] dark:placeholder:text-slate-500 dark:focus:border-[#DFB963]";

  return (
    <section
      id="contact"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-[#DFB963]">
              CONTACT
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F6F2E9] sm:text-5xl">
              Let&apos;s{" "}
              <span className="italic text-[#104A9C] dark:text-[#DFB963]">
                Connect
              </span>
            </h2>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            10
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-[#0C2146]/75 dark:text-slate-300">
              Open to internships, AI &amp; Machine Learning projects, technical
              discussions, and entry-level developer opportunities.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-card group flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm text-[#0C2146] dark:text-[#F6F2E9]"
              >
                <span className="inline-flex items-center gap-3">
                  <GitHubIcon
                    size={17}
                    className="text-[#104A9C] dark:text-[#DFB963]"
                  />
                  <span>GitHub · @manasgoyal99</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-[#0C2146]/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#104A9C] dark:text-slate-400 dark:group-hover:text-[#DFB963]"
                />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-card group flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm text-[#0C2146] dark:text-[#F6F2E9]"
              >
                <span className="inline-flex items-center gap-3">
                  <LinkedInIcon
                    size={17}
                    className="text-[#104A9C] dark:text-[#DFB963]"
                  />
                  <span>LinkedIn · Manas Goyal</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-[#0C2146]/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#104A9C] dark:text-slate-400 dark:group-hover:text-[#DFB963]"
                />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="arch-card group flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm text-[#0C2146] dark:text-[#F6F2E9]"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail
                    size={17}
                    className="text-[#104A9C] dark:text-[#DFB963]"
                  />
                  <span className="font-mono text-xs">{PERSONAL_INFO.email}</span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-[#0C2146]/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#104A9C] dark:text-slate-400 dark:group-hover:text-[#DFB963]"
                />
              </a>

              <div className="flex items-center gap-2 px-1 pt-1 font-mono text-xs text-[#0C2146]/60 dark:text-slate-400">
                <MapPin
                  size={13}
                  className="text-[#104A9C] dark:text-[#DFB963]"
                />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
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
                    className="mb-2 block font-mono text-[11px] tracking-wider text-[#0C2146]/65 uppercase dark:text-slate-400"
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
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                      <AlertCircle size={12} />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-[11px] tracking-wider text-[#0C2146]/65 uppercase dark:text-slate-400"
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
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                      <AlertCircle size={12} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="mb-2 block font-mono text-[11px] tracking-wider text-[#0C2146]/65 uppercase dark:text-slate-400"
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
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle size={12} />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-[11px] tracking-wider text-[#0C2146]/65 uppercase dark:text-slate-400"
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
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle size={12} />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#104A9C] px-6 py-3 text-xs font-semibold text-white transition-all duration-250 hover:bg-[#0D3E84] dark:bg-[#DFB963] dark:text-[#0B1324] dark:hover:bg-[#E7C677] cursor-pointer"
                >
                  <Send size={14} />
                  <span>Send Message</span>
                </button>
                <span className="font-mono text-[10px] text-[#0C2146]/55 dark:text-slate-400">
                  Client-side validation · Backend integration required to send
                </span>
              </div>

              {validationNotice && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#104A9C]/25 bg-[#EEF4FD] p-4 text-xs leading-relaxed text-[#0C2146] dark:border-[#DFB963]/30 dark:bg-[#0B1324] dark:text-[#F6F2E9]">
                  <Info
                    size={16}
                    className="mt-0.5 shrink-0 text-[#104A9C] dark:text-[#DFB963]"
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
