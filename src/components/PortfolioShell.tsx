"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./ThemeProvider";
import { PageLoader } from "./PageLoader";
import { InteractiveCursorSystem } from "./InteractiveCursorSystem";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { SelectedWorkSection } from "./SelectedWorkSection";
import { ApproachSection } from "./ApproachSection";
import { TechnicalArsenalSection } from "./TechnicalArsenalSection";
import { AIDevelopmentSection } from "./AIDevelopmentSection";
import { LearningTimelineSection } from "./LearningTimelineSection";
import { EducationSection } from "./EducationSection";
import { GitHubShowcaseSection } from "./GitHubShowcaseSection";
import { WritingSection } from "./WritingSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { ResumeModal } from "./ResumeModal";
import { AIPortfolioAssistant } from "./AIPortfolioAssistant";

export function PortfolioShell() {
  const [introOpen, setIntroOpen] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#EEF4FD] text-[#0C2146] transition-colors duration-300 dark:bg-[#060913] dark:text-[#F4F7FF]">
          <PageLoader
            visible={introOpen}
            onClose={() => setIntroOpen(false)}
            onOpenResume={() => setResumeOpen(true)}
          />
          <InteractiveCursorSystem />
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
            <AIDevelopmentSection />
            <LearningTimelineSection />
            <EducationSection />
            <GitHubShowcaseSection />
            <WritingSection />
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
    </ThemeProvider>
  );
}
