"use client";

import React, { useState } from "react";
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
import { AIPortfolioAssistant } from "./AIPortfolioAssistant";

export function PortfolioShell() {
  const [introOpen, setIntroOpen] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#060914] text-[#F8FAFC]">
        <PageLoader
          visible={introOpen}
          onClose={() => setIntroOpen(false)}
        />
        <Navbar
          onOpenResume={() => setResumeOpen(true)}
          onReplayIntro={() => setIntroOpen(true)}
        />

        <main className="relative z-10">
          <HeroSection
            onOpenResume={() => setResumeOpen(true)}
            onReplayIntro={() => setIntroOpen(true)}
          />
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
        <AIPortfolioAssistant onOpenResume={() => setResumeOpen(true)} />
      </div>
    </MotionConfig>
  );
}
