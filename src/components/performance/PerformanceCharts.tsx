'use client';

import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  ComposedChart,
} from 'recharts';
import { MonthlyPerformance, ThresholdConfig } from '@/types/portfolio';
import { BarChart2, TrendingUp, Layers } from 'lucide-react';

interface PerformanceChartsProps {
  data: MonthlyPerformance[];
  thresholds: ThresholdConfig;
}

type ChartTab = 'combined' | 'admissions' | 'achievement';

export default function PerformanceCharts({ data, thresholds }: PerformanceChartsProps) {
  const [activeTab, setActiveTab] = useState<ChartTab>('combined');

  // Format data for chart
  const chartData = data.map((item) => ({
    name: item.month.substring(0, 3),
    fullName: item.label,
    admissions: item.admissions ?? 0,
    achievement: item.targetAchievement ?? 0,
    hasData: item.admissions !== null || item.targetAchievement !== null,
  }));

  const hasAnyData = data.some(
    (item) => item.admissions !== null || item.targetAchievement !== null
  );

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const current = payload[0]?.payload;
      return (
        <div className="rounded-2xl bg-slate-950/90 border border-cyan-500/30 p-3.5 backdrop-blur-xl shadow-2xl space-y-1.5 text-xs">
          <p className="font-display font-bold text-white text-sm border-b border-white/10 pb-1">
            {current?.fullName}
          </p>
          <div className="flex items-center justify-between gap-4">
            <span className="text-cyan-400 font-medium">Admissions:</span>
            <span className="font-bold text-white">
              {current?.hasData && current?.admissions > 0 ? `${current.admissions} students` : 'Pending'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-purple-400 font-medium">Achievement:</span>
            <span className="font-bold text-white">
              {current?.hasData && current?.achievement > 0 ? `${current.achievement}%` : 'Pending'}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-3xl p-6 sm:p-8 backdrop-blur-xl bg-slate-900/70 border border-white/10 shadow-2xl space-y-6">
      {/* Chart Top Bar with View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            Performance Analytics &amp; Trends
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-time trajectory tracking admission conversions and quota fulfillment.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-white/10 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('combined')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'combined'
                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Dual Axis</span>
          </button>
          <button
            onClick={() => setActiveTab('admissions')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'admissions'
                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Admissions</span>
          </button>
          <button
            onClick={() => setActiveTab('achievement')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'achievement'
                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Target %</span>
          </button>
        </div>
      </div>

      {/* Empty State Banner if no values entered yet */}
      {!hasAnyData && (
        <div className="p-3.5 rounded-2xl bg-cyan-950/30 border border-cyan-500/20 text-xs sm:text-sm text-cyan-300 flex items-center justify-between">
          <span>
            ℹ️ All initial monthly records are currently blank/pending. Use <strong>Admin Edit</strong> mode to populate actual figures as admission cycles conclude.
          </span>
        </div>
      )}

      {/* Chart Canvas */}
      <div className="h-[320px] sm:h-[380px] w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'combined' ? (
            <ComposedChart data={chartData} margin={{ top: 15, right: 20, bottom: 20, left: 0 }}>
              <defs>
                <linearGradient id="barAdmissions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.9" />
                  <stop offset="100%" stop-color="#0284c7" stop-opacity="0.3" />
                </linearGradient>
                <linearGradient id="areaAchievement" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#c084fc" stop-opacity="0.3" />
                  <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.0" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.6} />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis
                yAxisId="left"
                stroke="#38bdf8"
                tick={{ fill: '#38bdf8', fontSize: 12 }}
                label={{ value: 'Admissions', angle: -90, position: 'insideLeft', fill: '#38bdf8', fontSize: 11 }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[0, 150]}
                stroke="#c084fc"
                tick={{ fill: '#c084fc', fontSize: 12 }}
                label={{ value: 'Target %', angle: 90, position: 'insideRight', fill: '#c084fc', fontSize: 11 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine yAxisId="right" y={100} stroke="#10b981" strokeDasharray="4 4" label={{ value: '100% Target', fill: '#10b981', fontSize: 10 }} />
              <Bar yAxisId="left" dataKey="admissions" fill="url(#barAdmissions)" radius={[6, 6, 0, 0]} maxBarSize={40} />
              <Line yAxisId="right" type="monotone" dataKey="achievement" stroke="#c084fc" strokeWidth={3} dot={{ r: 4, fill: '#c084fc' }} activeDot={{ r: 6 }} />
            </ComposedChart>
          ) : activeTab === 'admissions' ? (
            <BarChart data={chartData} margin={{ top: 15, right: 20, bottom: 20, left: 0 }}>
              <defs>
                <linearGradient id="barAdmissionsSingle" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.9" />
                  <stop offset="100%" stop-color="#0891b2" stop-opacity="0.2" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.6} />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="admissions" fill="url(#barAdmissionsSingle)" radius={[8, 8, 0, 0]} maxBarSize={48} />
            </BarChart>
          ) : (
            <LineChart data={chartData} margin={{ top: 15, right: 20, bottom: 20, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.6} />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis domain={[0, 150]} stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={thresholds.needsImprovementMax} stroke="#f43f5e" strokeDasharray="3 3" label={{ value: 'Needs Improvement', fill: '#f43f5e', fontSize: 10 }} />
              <ReferenceLine y={thresholds.progressingMax} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'Progressing', fill: '#f59e0b', fontSize: 10 }} />
              <ReferenceLine y={100} stroke="#10b981" strokeDasharray="4 4" label={{ value: '100% Target Met', fill: '#10b981', fontSize: 10 }} />
              <Line type="monotone" dataKey="achievement" stroke="#a855f7" strokeWidth={3.5} dot={{ r: 5, fill: '#a855f7' }} activeDot={{ r: 8, fill: '#38bdf8' }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Legend & Threshold Badges */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-400">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-cyan-400" /> Admissions Count
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-purple-400" /> Target % Curve
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
            0-{thresholds.needsImprovementMax}% Needs Improvement
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
            {thresholds.needsImprovementMax + 1}-{thresholds.progressingMax}% Progressing
          </span>
          <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            {thresholds.progressingMax + 1}-{thresholds.nearTargetMax}% Near Target
          </span>
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            100% Achieved
          </span>
          <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
            &gt;100% Exceeded
          </span>
        </div>
      </div>
    </div>
  );
}
