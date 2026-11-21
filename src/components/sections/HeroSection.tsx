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
      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Introductions, Quotes, Badges, CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.2)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
            </span>
            <span className="text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              College Vidya Career Specialist
            </span>
          </div>

          {/* Main Name & Title */}
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
              VANSH <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">CHAUHAN</span>
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-base sm:text-xl font-medium text-slate-300">
              <span className="text-cyan-400 font-semibold">{PROFILE_INFO.role}</span>
              <span className="text-slate-500">at</span>
              <span className="text-white font-semibold flex items-center gap-1.5 bg-blue-900/40 px-2.5 py-0.5 rounded-lg border border-blue-500/30">
                <Compass className="w-4 h-4 text-cyan-400" />
                {PROFILE_INFO.organization}
              </span>
            </div>
          </div>

          {/* Hero Tagline & Supporting Quote */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-900/80 to-slate-900/40 border-l-4 border-cyan-400 border-y border-r border-white/10 backdrop-blur-md shadow-xl">
            <p className="text-lg sm:text-xl font-semibold text-white italic tracking-wide">
              &ldquo;{PROFILE_INFO.tagline}&rdquo;
            </p>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              {PROFILE_INFO.summary}
            </p>
          </div>

          {/* Professional Badges */}
          <div className="flex flex-wrap gap-2 pt-1">
            {PROFILE_INFO.badges.map((badge, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900/70 border border-white/10 text-slate-300 flex items-center gap-1.5 shadow-sm hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
              >
                <Sparkles className="w-3 h-3 text-cyan-400" />
                {badge}
              </span>
            ))}
          </div>

          {/* CTA Action Buttons */}
          <div className="pt-2 flex flex-wrap gap-3 sm:gap-4 w-full sm:w-auto">
            {/* 1. Explore My Journey */}
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.35)] hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>Explore My Journey</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* 2. View Performance */}
            <a
              href="#performance"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-slate-900/80 hover:bg-slate-800 text-white border border-cyan-500/40 hover:border-cyan-400 shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              <span>View Performance</span>
            </a>

            {/* 3. Download Resume */}
            <a
              href="/Vansh_Chauhan_Resume.pdf"
              download="Vansh_Chauhan_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-sm bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 hover:border-white/25 transition-all duration-300"
            >
              <Download className="w-4 h-4 text-purple-400" />
              <span>Download Resume</span>
            </a>

            {/* 4. Connect on LinkedIn */}
            <a
              href={PROFILE_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium text-sm bg-[#0077B5]/20 hover:bg-[#0077B5]/30 text-sky-200 border border-[#0077B5]/40 hover:border-[#0077B5] transition-all duration-300"
            >
              <Linkedin className="w-4 h-4 text-[#0077B5]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right Column: 3D Profile Presentation & Floating Stats */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
          <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] lg:w-[420px] lg:h-[420px]">
            {/* Pulsing Cybernetic Aura Rings */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-purple-600/20 to-blue-500/20 blur-2xl animate-pulse" />
            <div className="absolute -inset-3 rounded-full border border-cyan-500/30 animate-spin-slow opacity-60" />
            <div className="absolute -inset-6 rounded-full border border-dashed border-purple-500/30 animate-[spin_35s_linear_infinite_reverse] opacity-40" />

            {/* Glowing Circular Photo Container */}
            <div className="relative w-full h-full rounded-full p-2.5 bg-gradient-to-b from-cyan-400/40 via-purple-500/20 to-transparent shadow-[0_0_50px_rgba(6,182,212,0.3)] backdrop-blur-sm">
              <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#0f172a] to-[#050814] border-2 border-cyan-400/50 relative flex items-center justify-center group">
                <Image
                  src={photoError ? '/profile.svg' : ASSETS.profile.hero}
                  alt={ASSETS.profile.alt}
                  fill
                  sizes="(max-width: 768px) 300px, 420px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority
                  onError={() => setPhotoError(true)}
                />

                {/* Subtle Inner Gradient Shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050814]/80 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-5 inset-x-0 text-center pointer-events-none">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-slate-950/80 border border-cyan-400/40 text-[11px] font-semibold text-cyan-300 tracking-wider uppercase backdrop-blur-md">
                    OLODL Specialist
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Achievement Card 1 (Top Left) */}
            <div className="absolute -top-3 -left-4 sm:-left-8 p-3 rounded-2xl bg-[#0b0f19]/90 border border-cyan-500/30 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.5)] animate-float flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Efficiency Boost
                </p>
                <p className="text-sm font-bold text-white font-display">
                  +25% CRM Workflow
                </p>
              </div>
            </div>

            {/* Floating Achievement Card 2 (Bottom Right) */}
            <div className="absolute -bottom-4 -right-2 sm:-right-6 p-3 rounded-2xl bg-[#0b0f19]/90 border border-purple-500/30 backdrop-blur-xl shadow-[0_10px_25px_rgba(0,0,0,0.5)] animate-float-delayed flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Ecosystem
                </p>
                <p className="text-sm font-bold text-white font-display">
                  6+ Top Universities
                </p>
              </div>
            </div>

            {/* Floating Achievement Card 3 (Bottom Left) */}
            <div className="absolute bottom-12 -left-6 sm:-left-10 p-2.5 rounded-2xl bg-[#0b0f19]/90 border border-emerald-500/30 backdrop-blur-xl shadow-lg animate-float-slow hidden sm:flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-semibold">
                  Admissions Status
                </p>
                <p className="text-xs font-bold text-emerald-400">
                  {stats?.totalAdmissions !== null && stats?.totalAdmissions !== undefined
                    ? `${stats.totalAdmissions} Admissions Recorded`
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
