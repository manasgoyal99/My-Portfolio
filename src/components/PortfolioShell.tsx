"use client";

import React, { useState } from "react";
import { IntroPreloader } from "./IntroPreloader";
import { ParticleBackground } from "./ParticleBackground";
import { SpiderWebSystem } from "./SpiderWebSystem";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { PhilosophySection } from "./PhilosophySection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { TimelineSection } from "./TimelineSection";
import { EducationSection } from "./EducationSection";
import { ArticlesSection } from "./ArticlesSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

export function PortfolioShell() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100">
      <IntroPreloader onComplete={() => setIntroDone(true)} />
      <ParticleBackground />
      <SpiderWebSystem />
      <Navbar />

      <main
        className={`relative z-10 transition-opacity duration-500 ${
          introDone ? "opacity-100" : "opacity-95"
        }`}
      >
        <HeroSection />
        <AboutSection />
        <PhilosophySection />
        <SkillsSection />
        <ProjectsSection />
        <TimelineSection />
        <EducationSection />
        <ArticlesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
