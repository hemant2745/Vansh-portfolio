'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Compass,
  ArrowRight,
  BarChart3,
  Download,
  Linkedin,
  Sparkles,
  Award,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';
import { PROFILE_INFO } from '@/data/initialData';
import { ASSETS } from '@/config/assets';
import { PerformanceStats } from '@/types/portfolio';

interface HeroSectionProps {
  stats?: PerformanceStats | null;
}

export default function HeroSection({ stats }: HeroSectionProps) {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Introductions, Quotes, Badges, CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          {/* Top Pill Badge (Neumorphic Inset Trough with Coral Indicator) */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full neu-inset text-xs font-bold text-slate-700">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff5745] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ff5745]" />
            </span>
            <span className="tracking-wider uppercase text-[11px] text-[#ff5745]">
              College Vidya Career Specialist
            </span>
          </div>

          {/* Main Name & Title */}
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-extrabold text-slate-800 tracking-tight leading-[1.08]">
              VANSH{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] via-[#ff7e5f] to-[#f6416c]">
                CHAUHAN
              </span>
            </h1>
            <div className="flex flex-wrap items-center gap-2.5 text-base sm:text-xl font-semibold text-slate-700">
              <span className="text-[#ff5745] font-bold">{PROFILE_INFO.role}</span>
              <span className="text-slate-400">at</span>
              <span className="text-slate-800 font-bold flex items-center gap-2 px-3 py-1 rounded-full neu-card">
                <Compass className="w-4 h-4 text-[#ff5745]" />
                {PROFILE_INFO.organization}
              </span>
            </div>
          </div>

          {/* Hero Tagline & Supporting Quote (Neumorphic Raised Card with Inset Coral Border) */}
          <div className="p-5 sm:p-6 rounded-3xl neu-card border-l-4 border-[#ff5745] space-y-2.5">
            <p className="text-lg sm:text-xl font-bold text-slate-800 italic tracking-wide">
              &ldquo;{PROFILE_INFO.tagline}&rdquo;
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              {PROFILE_INFO.summary}
            </p>
          </div>

          {/* Professional Badges (Tactile Embossed Pills) */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {PROFILE_INFO.badges.map((badge, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 neu-btn flex items-center gap-1.5 border border-white"
              >
                <Sparkles className="w-3 h-3 text-[#ff5745]" />
                {badge}
              </span>
            ))}
          </div>

          {/* CTA Action Buttons (Matching Button Styles from Uploaded Reference) */}
          <div className="pt-2 flex flex-wrap gap-3 sm:gap-4 w-full sm:w-auto">
            {/* 1. Explore My Journey (Vibrant Coral Gradient) */}
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-sm neu-coral-btn"
            >
              <span>Explore My Journey</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* 2. View Performance (Tactile Raised White Button) */}
            <a
              href="#performance"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-bold text-sm text-slate-700 neu-btn border border-white"
            >
              <BarChart3 className="w-4 h-4 text-[#ff5745]" />
              <span>View Performance</span>
            </a>

            {/* 3. Download Resume */}
            <a
              href="/Vansh_Chauhan_Resume.pdf"
              download="Vansh_Chauhan_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full font-semibold text-xs sm:text-sm text-slate-600 neu-btn border border-white"
            >
              <Download className="w-4 h-4 text-slate-700" />
              <span>Download Resume</span>
            </a>

            {/* 4. Connect on LinkedIn */}
            <a
              href={PROFILE_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full font-semibold text-xs sm:text-sm text-[#0077B5] neu-btn border border-white"
            >
              <Linkedin className="w-4 h-4 text-[#0077B5]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right Column: Neumorphic Dial-Style Profile & Floating Chips */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
          <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] lg:w-[420px] lg:h-[420px]">
            {/* Outer Neumorphic Dial Rim (Inspired by the big circular dial in the image) */}
            <div className="absolute inset-0 rounded-full neu-dial flex items-center justify-center p-4">
              {/* Inset Trough Ring */}
              <div className="w-full h-full rounded-full neu-inset p-3.5 flex items-center justify-center relative">
                {/* Thin Coral Accent Line */}
                <div className="absolute inset-2 rounded-full border-2 border-dashed border-[#ff5745]/30 animate-spin-slow pointer-events-none" />

                {/* Inner Raised Center Bezel holding Photograph */}
                <div className="w-full h-full rounded-full overflow-hidden bg-[#eef2f7] shadow-neu-flat relative border-4 border-[#eef2f7] group">
                  <Image
                    src={photoError ? '/profile.svg' : ASSETS.profile.hero}
                    alt={ASSETS.profile.alt}
                    fill
                    sizes="(max-width: 768px) 300px, 420px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    priority
                    onError={() => setPhotoError(true)}
                  />

                  {/* Bottom Neumorphic Pill Label */}
                  <div className="absolute bottom-4 inset-x-0 text-center pointer-events-none">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-[#eef2f7] shadow-neu-flat text-[10px] font-extrabold text-[#ff5745] tracking-wider uppercase border border-white">
                      OLODL Specialist
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Neumorphic Chip 1 (Top Left) */}
            <div className="absolute -top-3 -left-4 sm:-left-8 p-3 rounded-2xl bg-[#eef2f7] shadow-neu-flat animate-float flex items-center gap-3 border border-white">
              <div className="w-10 h-10 rounded-full bg-[#eef2f7] shadow-neu-inset flex items-center justify-center text-[#ff5745]">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                  Efficiency Boost
                </p>
                <p className="text-sm font-black text-slate-800 font-display">
                  +25% CRM Workflow
                </p>
              </div>
            </div>

            {/* Floating Neumorphic Chip 2 (Bottom Right) */}
            <div className="absolute -bottom-4 -right-2 sm:-right-6 p-3 rounded-2xl bg-[#eef2f7] shadow-neu-flat animate-float-delayed flex items-center gap-3 border border-white">
              <div className="w-10 h-10 rounded-full bg-[#eef2f7] shadow-neu-inset flex items-center justify-center text-[#ff5745]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                  Ecosystem
                </p>
                <p className="text-sm font-black text-slate-800 font-display">
                  6+ Top Universities
                </p>
              </div>
            </div>

            {/* Floating Neumorphic Chip 3 (Bottom Left) */}
            <div className="absolute bottom-12 -left-6 sm:-left-10 p-2.5 rounded-2xl bg-[#eef2f7] shadow-neu-flat animate-float-slow hidden sm:flex items-center gap-2.5 border border-white">
              <div className="w-8 h-8 rounded-full bg-[#eef2f7] shadow-neu-inset flex items-center justify-center text-[#ff5745]">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold">
                  Admissions Status
                </p>
                <p className="text-xs font-black text-slate-800">
                  {stats?.totalAdmissions !== null && stats?.totalAdmissions !== undefined
                    ? `${stats.totalAdmissions} Admissions`
                    : 'Track Live on Dashboard'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
