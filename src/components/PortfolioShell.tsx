"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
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

export function PortfolioShell() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#06080F] text-[#F8FAFC]">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main className="relative z-10">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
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
