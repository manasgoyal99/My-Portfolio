"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, FolderGit2, GitFork, Star } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

interface PublicRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
}

const VERIFIED_PUBLIC_FALLBACK: PublicRepo[] = [
  {
    id: 1,
    name: "House-Price-Prediction-MLP",
    html_url: "https://github.com/manasgoyal99/House-Price-Prediction-MLP",
    description:
      "House Price Prediction using Deep Learning and MLP Neural Network",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-12-19T05:35:02Z",
  },
  {
    id: 2,
    name: "Student_Marks_Prediction",
    html_url: "https://github.com/manasgoyal99/Student_Marks_Prediction",
    description:
      "Streamlit machine learning app predicting student marks from study indicators",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-12-10T16:48:55Z",
  },
  {
    id: 3,
    name: "TradeWise",
    html_url: "https://github.com/manasgoyal99/TradeWise",
    description:
      "NSE Stock Analysis and Interactive Streamlit Dashboard using Python",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-10-26T04:50:26Z",
  },
  {
    id: 4,
    name: "Assignment1",
    html_url: "https://github.com/manasgoyal99/Assignment1",
    description: "AI Engineering Preprocessing Pipeline Assignment",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-09-24T13:11:24Z",
  },
  {
    id: 5,
    name: "My-Portfolio",
    html_url: "https://github.com/manasgoyal99/My-Portfolio",
    description: "My Personal Portfolio Website",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-12-22T00:00:00Z",
  },
  {
    id: 6,
    name: "student_management_using_classes",
    html_url:
      "https://github.com/manasgoyal99/student_management_using_classes",
    description: "Object-oriented student management system in Python",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: "2026-10-07T15:51:20Z",
  },
];

export function GitHubShowcaseSection() {
  const [repos, setRepos] = useState<PublicRepo[]>(VERIFIED_PUBLIC_FALLBACK);
  const [syncedLive, setSyncedLive] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(
      "https://api.github.com/users/manasgoyal99/repos?sort=updated&per_page=12"
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PublicRepo[] | null) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const filtered = data
          .filter((r) => r.name.toLowerCase() !== "manasgoyal99")
          .slice(0, 6);
        if (filtered.length > 0) {
          setRepos(filtered);
          setSyncedLive(true);
        }
      })
      .catch(() => {
        // Keep verified fallback repositories silently
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      className="relative border-t border-[#0C2146]/10 py-20 dark:border-white/10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#0C2146]/10 pb-8 dark:border-white/10">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#1D63C5] uppercase dark:text-cyan-400">
              GITHUB SHOWCASE
            </p>
            <h2 className="font-serif-display mt-2 text-4xl tracking-tight text-[#0C2146] dark:text-[#F4F7FF] sm:text-5xl">
              Open Source{" "}
              <span className="italic text-[#104A9C] dark:text-cyan-300">
                Repositories
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-[#0C2146]/70 dark:text-slate-300">
              Live public repositories synced from{" "}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono underline decoration-dotted hover:text-[#104A9C] dark:hover:text-cyan-300"
              >
                github.com/manasgoyal99
              </a>{" "}
              {syncedLive ? "· Live GitHub API Feed" : "· Verified Public Snapshot"}
            </p>
          </div>
          <span aria-hidden="true" className="watermark-num text-6xl sm:text-8xl">
            08
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="arch-card group flex flex-col justify-between rounded-[22px] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0C2146]/10 bg-[#EEF4FD] text-[#104A9C] dark:border-white/10 dark:bg-[#060913] dark:text-cyan-300">
                    <FolderGit2 size={16} />
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-[#0C2146]/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#104A9C] dark:text-slate-400 dark:group-hover:text-cyan-300"
                  />
                </div>

                <h3 className="mt-4 truncate font-mono text-sm font-semibold text-[#0C2146] group-hover:text-[#104A9C] dark:text-white dark:group-hover:text-cyan-300">
                  {repo.name}
                </h3>

                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#0C2146]/70 dark:text-slate-300">
                  {repo.description ??
                    "Public repository by Manas Goyal on GitHub."}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#0C2146]/10 pt-3.5 font-mono text-[10px] text-[#0C2146]/65 dark:border-white/10 dark:text-slate-400">
                <span className="rounded bg-[#EEF4FD] px-2 py-0.5 text-[#104A9C] dark:bg-[#060913] dark:text-cyan-300">
                  {repo.language ?? "Python"}
                </span>

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star size={11} />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork size={11} />
                    {repo.forks_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={11} />
                    {new Date(repo.pushed_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#0C2146]/15 bg-white/85 px-6 py-3 font-mono text-xs font-semibold text-[#0C2146] transition-colors hover:border-[#104A9C] hover:text-[#104A9C] dark:border-white/15 dark:bg-[#0D162B] dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <GitHubIcon size={15} />
            <span>View All Public Repositories on GitHub</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
