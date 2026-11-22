'use client';

import React from 'react';
import {
  Trophy,
  Award,
  TrendingUp,
  Users,
  Compass,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { MonthlyPerformance, PerformanceStats } from '@/types/portfolio';

interface AchievementsSectionProps {
  stats: PerformanceStats;
  months: MonthlyPerformance[];
}

export default function AchievementsSection({ stats, months }: AchievementsSectionProps) {
  const cards = [
    {
      title: 'Monthly Admission Performance',
      value:
        stats.totalAdmissions !== null
          ? `${stats.totalAdmissions}`
          : 'Live Tracking Active',
      sub:
        stats.totalAdmissions !== null
          ? 'Total Verified Admissions Logged'
          : 'Pending Real Monthly Input (Blank/--) ',
      desc: 'Dynamic figures linked directly to verified database records of student enrollments.',
      icon: Users,
      isDark: false,
    },
    {
      title: 'Target Quota Achievement',
      value:
        stats.averageAchievement !== null
          ? `${stats.averageAchievement}%`
          : 'Tracked Live',
      sub:
        stats.averageAchievement !== null
          ? 'Average Fulfillment Across Cycles'
          : 'Configured & Ready for Data',
      desc: 'Real-time calculation comparing admissions targets against actual enrollments.',
      icon: TrendingUp,
      isDark: true, // High-contrast charcoal card like reference image
    },
    {
      title: 'Communication Efficiency Improvement',
      value: '+25%',
      sub: 'Verified Institutional Result',
      desc: 'Enhanced query response velocity and resolved stakeholder backlogs at Uttaranchal University.',
      icon: Trophy,
      isDark: false,
    },
    {
      title: 'Student Enrollment Contributions',
      value: 'College Vidya',
      sub: 'Higher Education Advisory',
      desc: 'Guiding candidates end-to-end across leading online degree programs and university selection.',
      icon: Compass,
      isDark: false,
    },
    {
      title: 'CRM Experience & System Mastery',
      value: 'Multi-Tenant',
      sub: 'Lead Lifecycle Management',
      desc: 'Systematic pipeline tracking, record hygiene, student follow-ups, and data-backed analytics.',
      icon: Award,
      isDark: false,
    },
    {
      title: 'Student Counseling Experience',
      value: 'OLODL Focus',
      sub: 'Empathetic Guidance',
      desc: 'Deep specialization in clarifying UGC-DEB accreditations and matching aspirants with suitable degrees.',
      icon: MessageSquare,
      isDark: false,
    },
  ];

  return (
    <section id="achievements" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-btn text-xs font-bold text-slate-700 tracking-wider">
            <Trophy className="w-3.5 h-3.5 text-[#ff5745]" />
            <span>Proven Impact</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            Professional Achievements &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] via-[#ff7e5f] to-[#f6416c]">
              Impact
            </span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Tangible milestones driven by disciplined counseling, institutional relationship management, and verified operational performance.
          </p>
        </div>

        {/* 6 Achievements Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((c, idx) => {
            const Icon = c.icon;
            return (
              <div
                key={idx}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 group ${
                  c.isDark ? 'neu-dark-card' : 'neu-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                        c.isDark ? 'bg-white/10 text-[#ff7e5f]' : 'neu-dial text-[#ff5745]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider px-3 py-1 rounded-full font-bold ${
                        c.isDark ? 'bg-white/10 text-slate-300' : 'neu-inset text-slate-500'
                      }`}
                    >
                      Verified
                    </span>
                  </div>

                  <p
                    className={`text-xs uppercase tracking-wider font-bold mb-1.5 ${
                      c.isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {c.title}
                  </p>

                  <div className="space-y-0.5 mb-3">
                    <div
                      className={`font-display font-black text-2xl sm:text-3xl ${
                        c.isDark
                          ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#ff5745] to-[#f6416c]'
                          : 'text-slate-800'
                      }`}
                    >
                      {c.value}
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        c.isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {c.sub}
                    </div>
                  </div>

                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      c.isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {c.desc}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-3 flex items-center justify-between text-[11px] font-medium border-t ${
                    c.isDark
                      ? 'border-white/10 text-slate-400'
                      : 'border-slate-300/40 text-slate-500'
                  }`}
                >
                  <span>Professional Record</span>
                  <Sparkles
                    className={`w-3.5 h-3.5 ${
                      c.isDark ? 'text-[#ff7e5f]' : 'text-[#ff5745]'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
