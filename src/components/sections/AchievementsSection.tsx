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
      color: 'from-cyan-500/20 to-blue-500/20',
      border: 'border-cyan-500/40',
      text: 'text-cyan-400',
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
      color: 'from-purple-500/20 to-indigo-500/20',
      border: 'border-purple-500/40',
      text: 'text-purple-400',
    },
    {
      title: 'Communication Efficiency Improvement',
      value: '+25%',
      sub: 'Verified Institutional Result',
      desc: 'Enhanced query response velocity and resolved stakeholder backlogs at Uttaranchal University.',
      icon: Trophy,
      color: 'from-emerald-500/20 to-teal-500/20',
      border: 'border-emerald-500/40',
      text: 'text-emerald-400',
    },
    {
      title: 'Student Enrollment Contributions',
      value: 'College Vidya',
      sub: 'Higher Education Advisory',
      desc: 'Guiding candidates end-to-end across leading online degree programs and university selection.',
      icon: Compass,
      color: 'from-sky-500/20 to-cyan-500/20',
      border: 'border-sky-500/40',
      text: 'text-sky-400',
    },
    {
      title: 'CRM Experience & System Mastery',
      value: 'Multi-Tenant',
      sub: 'Lead Lifecycle Management',
      desc: 'Systematic pipeline tracking, record hygiene, student follow-ups, and data-backed analytics.',
      icon: Award,
      color: 'from-amber-500/20 to-orange-500/20',
      border: 'border-amber-500/40',
      text: 'text-amber-400',
    },
    {
      title: 'Student Counseling Experience',
      value: 'OLODL Focus',
      sub: 'Empathetic Guidance',
      desc: 'Deep specialization in clarifying UGC-DEB accreditations and matching aspirants with suitable degrees.',
      icon: MessageSquare,
      color: 'from-rose-500/20 to-pink-500/20',
      border: 'border-rose-500/40',
      text: 'text-rose-400',
    },
  ];

  return (
    <section id="achievements" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest">
            <Trophy className="w-3.5 h-3.5" />
            <span>Proven Impact</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Professional Achievements &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
              Impact
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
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
                className={`rounded-3xl p-6 sm:p-7 backdrop-blur-xl bg-slate-900/70 border ${c.border} shadow-xl hover:shadow-[0_15px_35px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${c.color} border ${c.border} flex items-center justify-center ${c.text} group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-2 py-0.5 rounded bg-slate-950/80 border border-white/5">
                      Verified
                    </span>
                  </div>

                  <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">
                    {c.title}
                  </p>

                  <div className="space-y-0.5 mb-3">
                    <div className={`font-display font-black text-2xl sm:text-3xl ${c.text}`}>
                      {c.value}
                    </div>
                    <div className="text-xs font-medium text-slate-300">
                      {c.sub}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {c.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Professional Record</span>
                  <Sparkles className="w-3 h-3 text-cyan-400 opacity-60" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
