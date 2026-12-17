"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { PageLoader } from "./PageLoader";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { SelectedWorkSection } from "./SelectedWorkSection";
import { ApproachSection } from "./ApproachSection";
import { TechnicalArsenalSection } from "./TechnicalArsenalSection";
import { AIDevelopmentSection } from "./AIDevelopmentSection";
import { LearningTimelineSection } from "./LearningTimelineSection";
import { EducationSection } from "./EducationSection";
import { WritingSection } from "./WritingSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

export function PortfolioShell() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#06080d] text-slate-50">
        <PageLoader />
        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <SelectedWorkSection />
          <ApproachSection />
          <TechnicalArsenalSection />
          <AIDevelopmentSection />
          <LearningTimelineSection />
          <EducationSection />
          <WritingSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
