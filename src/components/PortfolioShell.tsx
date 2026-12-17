"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./ThemeProvider";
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
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#EEF4FD] text-[#0C2146] transition-colors duration-300 dark:bg-[#0B1324] dark:text-[#F6F2E9]">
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
    </ThemeProvider>
  );
}
