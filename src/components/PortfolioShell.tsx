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

export function PortfolioShell() {
  const [introOpen, setIntroOpen] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#05070D] text-[#F8FAFC]">
        <PageLoader
          visible={introOpen}
          onClose={() => setIntroOpen(false)}
        />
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
