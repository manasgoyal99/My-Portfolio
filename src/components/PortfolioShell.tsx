"use client";

import React, { useState, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";
import { PageLoader } from "./PageLoader";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { SelectedWorkSection } from "./SelectedWorkSection";
import { ApproachSection } from "./ApproachSection";
import { TechnicalArsenalSection } from "./TechnicalArsenalSection";
import { LearningTimelineSection } from "./LearningTimelineSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { ResumeModal } from "./ResumeModal";

const introListeners = new Set<() => void>();

function subscribeIntro(cb: () => void) {
  introListeners.add(cb);
  return () => introListeners.delete(cb);
}

function getIntroSeenSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem("mg-intro-seen") === "1";
  } catch {
    return false;
  }
}

function getIntroServerSnapshot(): boolean {
  return false;
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem("mg-intro-seen", "1");
  } catch {
    // ignore storage errors
  }
  introListeners.forEach((cb) => cb());
}

export function PortfolioShell() {
  const introSeen = useSyncExternalStore(
    subscribeIntro,
    getIntroSeenSnapshot,
    getIntroServerSnapshot
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#05070D] text-[#F8FAFC]">
        <PageLoader visible={!introSeen} onClose={markIntroSeen} />
        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection onOpenResume={() => setResumeOpen(true)} />
          <SelectedWorkSection />
          <ApproachSection />
          <TechnicalArsenalSection />
          <LearningTimelineSection />
          <ContactSection />
        </main>

        <Footer />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
