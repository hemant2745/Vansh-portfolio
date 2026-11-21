'use client';

import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  Users,
  ShieldCheck,
  Calendar,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { MonthlyPerformance, ThresholdConfig, PerformanceStats } from '@/types/portfolio';
import MonthlyCard from '../performance/MonthlyCard';
import PerformanceCharts from '../performance/PerformanceCharts';
import AdminEditModal from '../performance/AdminEditModal';
import { getTierDisplayInfo } from '@/lib/performanceUtils';

interface PerformanceDashboardProps {
  initialMonths: MonthlyPerformance[];
  initialThresholds: ThresholdConfig;
  initialStats: PerformanceStats;
}

export default function PerformanceDashboard({
  initialMonths,
  initialThresholds,
  initialStats,
}: PerformanceDashboardProps) {
  const [months, setMonths] = useState<MonthlyPerformance[]>(initialMonths);
  const [thresholds, setThresholds] = useState<ThresholdConfig>(initialThresholds);
  const [stats, setStats] = useState<PerformanceStats>(initialStats);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const handleDataUpdated = (data: {
    months: MonthlyPerformance[];
    thresholds: ThresholdConfig;
  }) => {
    setMonths(data.months);
    setThresholds(data.thresholds);
    // Recalculate stats dynamically
    const recorded = data.months.filter(
      (m) => m.admissions !== null && m.admissions !== undefined
    );
    const recordedAch = data.months.filter(
      (m) => m.targetAchievement !== null && m.targetAchievement !== undefined
    );

    const totalAdmissions = recorded.length > 0
      ? recorded.reduce((acc, m) => acc + (m.admissions || 0), 0)
      : null;

    const averageAchievement = recordedAch.length > 0
      ? Math.round(
          recordedAch.reduce((acc, m) => acc + (m.targetAchievement || 0), 0) /
            recordedAch.length
        )
      : null;

    let highestMonth = null;
    if (recorded.length > 0) {
      const top = [...recorded].sort(
        (a, b) => (b.admissions || 0) - (a.admissions || 0)
      )[0];
      highestMonth = {
        month: top.label,
        admissions: top.admissions || 0,
        achievement: top.targetAchievement || 0,
      };
    }

    setStats({
      totalAdmissions,
      averageAchievement,
      highestMonth,
      recordedMonthsCount: Math.max(recorded.length, recordedAch.length),
      totalMonthsCount: data.months.length,
      overallStatus:
        averageAchievement !== null
          ? averageAchievement >= 100
            ? 'target_achieved'
            : averageAchievement >= 75
            ? 'near_target'
            : 'progressing'
          : 'unentered',
    });
  };

  const overallTierInfo = getTierDisplayInfo(stats.overallStatus);

  return (
    <section id="performance" className="relative py-24 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Core Performance Section</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Monthly Performance &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
                Admission Achievements
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Transparent, data-backed tracker recording monthly student enrollments, quota milestones, and institutional conversion rates at College Vidya.
            </p>
          </div>

          {/* Admin Management Trigger Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-purple-600/20 hover:from-cyan-500/30 hover:to-purple-600/30 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all font-semibold text-xs sm:text-sm group focus:outline-none"
            >
              <ShieldCheck className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span>Admin / Edit Performance</span>
            </button>
          </div>
        </div>

        {/* Top Executive KPI Summary Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* 1. Total Admissions */}
          <div className="rounded-3xl p-6 bg-slate-900/70 border border-cyan-500/30 backdrop-blur-xl shadow-xl flex flex-col justify-between hover:border-cyan-400 transition-all">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <span>Total Admissions</span>
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="font-display font-black text-3xl sm:text-4xl text-white">
                {stats.totalAdmissions !== null ? stats.totalAdmissions : '--'}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {stats.recordedMonthsCount > 0
                  ? `Cumulative across ${stats.recordedMonthsCount} recorded cycles`
                  : 'Awaiting monthly cycle entries'}
              </p>
            </div>
          </div>

          {/* 2. Average Monthly Achievement */}
          <div className="rounded-3xl p-6 bg-slate-900/70 border border-purple-500/30 backdrop-blur-xl shadow-xl flex flex-col justify-between hover:border-purple-400 transition-all">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <span>Avg. Target Achievement</span>
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="font-display font-black text-3xl sm:text-4xl text-purple-300">
                {stats.averageAchievement !== null ? `${stats.averageAchievement}%` : '--'}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {stats.averageAchievement !== null
                  ? `Performance rating: ${overallTierInfo.label}`
                  : 'Pending monthly input'}
              </p>
            </div>
          </div>

          {/* 3. Highest Performing Month */}
          <div className="rounded-3xl p-6 bg-slate-900/70 border border-emerald-500/30 backdrop-blur-xl shadow-xl flex flex-col justify-between hover:border-emerald-400 transition-all">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <span>Peak Month</span>
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="font-display font-black text-2xl sm:text-3xl text-white truncate">
                {stats.highestMonth ? stats.highestMonth.month : '--'}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {stats.highestMonth
                  ? `${stats.highestMonth.admissions} admissions (${stats.highestMonth.achievement}%)`
                  : 'Calculated upon first record'}
              </p>
            </div>
          </div>

          {/* 4. Active Tracker Cycles */}
          <div className="rounded-3xl p-6 bg-slate-900/70 border border-white/10 backdrop-blur-xl shadow-xl flex flex-col justify-between hover:border-white/20 transition-all">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <span>Tracked Cycles</span>
              <div className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="font-display font-black text-3xl sm:text-4xl text-white">
                {months.length}{' '}
                <span className="text-sm font-normal text-slate-400">Months</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                April 2026 – {months[months.length - 1]?.label || 'November 2026'}
              </p>
            </div>
          </div>
        </div>

        {/* 8+ Monthly Performance Cards Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-cyan-400" />
              Monthly Admission Cycles (2026 Academic Season)
            </h3>
            <span className="text-xs text-slate-400 hidden sm:inline">
              8 Discrete Performance Cards • Scalable Architecture
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {months.map((item) => (
              <MonthlyCard
                key={item.id}
                data={item}
                thresholds={thresholds}
                onEditMonth={() => setIsAdminOpen(true)}
              />
            ))}
          </div>
        </div>

        {/* Data Visualizations and Charts */}
        <PerformanceCharts data={months} thresholds={thresholds} />

        {/* Admin Edit Modal */}
        <AdminEditModal
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
          months={months}
          thresholds={thresholds}
          onDataUpdated={handleDataUpdated}
        />
      </div>
    </section>
  );
}
