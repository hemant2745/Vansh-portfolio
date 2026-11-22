import React from 'react';
import dynamic from 'next/dynamic';
import { getPerformanceData, getThresholdConfig } from '@/lib/storage';
import { computePerformanceStats } from '@/lib/performanceUtils';
import NavbarContainer from '@/components/layout/NavbarContainer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import PerformanceDashboard from '@/components/sections/PerformanceDashboard';
import UniversitiesSection from '@/components/sections/UniversitiesSection';
import SkillsSection from '@/components/sections/SkillsSection';
import EducationSection from '@/components/sections/EducationSection';
import ResearchSection from '@/components/sections/ResearchSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import AchievementsSection from '@/components/sections/AchievementsSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/layout/Footer';

// Client-only 3D Backgrounds with fallback
const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), { ssr: false });
const FloatingLogosBackground = dynamic(
  () => import('@/components/3d/FloatingLogosBackground'),
  { ssr: false }
);

export const revalidate = 0; // Ensure fresh data on request

export default async function HomePage() {
  // Read persistent data from backend storage
  const months = getPerformanceData();
  const thresholds = getThresholdConfig();
  const stats = computePerformanceStats(months, thresholds);

  return (
    <div className="relative min-h-screen bg-[#eef2f7] text-slate-800 overflow-x-hidden">
      {/* 3D Background Layers */}
      <FloatingLogosBackground />
      <HeroScene />

      {/* Floating Navbar with Admin Mode control */}
      <NavbarContainer />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection stats={stats} />
        <AboutSection />
        <ExperienceSection />
        <PerformanceDashboard
          initialMonths={months}
          initialThresholds={thresholds}
          initialStats={stats}
        />
        <UniversitiesSection />
        <SkillsSection />
        <EducationSection />
        <ResearchSection />
        <ProjectsSection />
        <AchievementsSection stats={stats} months={months} />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
