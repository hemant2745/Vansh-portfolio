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

  const chartData = data.map((item) => ({
    name: item.month.substring(0, 3),
    fullName: item.label,
    admissions: item.admissions ?? 0,
    achievement: item.targetAchievement ?? 0,
    hasData: item.admissions !== null || item.targetAchievement !== null,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const current = payload[0]?.payload;
      return (
        <div className="rounded-2xl neu-card p-4 border border-white space-y-1.5 text-xs text-slate-800">
          <p className="font-display font-bold text-slate-900 text-sm border-b border-slate-200 pb-1">
            {current?.fullName}
          </p>
          <div className="flex items-center justify-between gap-4">
            <span className="text-[#ff5745] font-bold">Admissions:</span>
            <span className="font-extrabold text-slate-800">
              {current?.hasData && current?.admissions > 0 ? `${current.admissions} students` : 'Pending'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-600 font-bold">Achievement:</span>
            <span className="font-extrabold text-[#ff5745]">
              {current?.hasData && current?.achievement > 0 ? `${current.achievement}%` : 'Pending'}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-3xl p-6 sm:p-8 neu-card border border-white space-y-6">
      {/* Chart Top Bar with View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-800 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#ff5745]" />
            Performance Analytics &amp; Trends
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Real-time trajectory tracking admission conversions and quota fulfillment.
          </p>
        </div>

        {/* Tab Controls (Tactile Sunken Slot with Pill Buttons) */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-full neu-inset self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('combined')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeTab === 'combined'
                ? 'neu-coral-btn'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Dual Axis</span>
          </button>
          <button
            onClick={() => setActiveTab('admissions')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeTab === 'admissions'
                ? 'neu-coral-btn'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Admissions</span>
          </button>
          <button
            onClick={() => setActiveTab('achievement')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              activeTab === 'achievement'
                ? 'neu-coral-btn'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Target %</span>
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-[320px] sm:h-[380px] w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'combined' ? (
            <ComposedChart data={chartData} margin={{ top: 15, right: 20, bottom: 20, left: 0 }}>
              <defs>
                <linearGradient id="neuBarCoral" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff5745" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#f6416c" stopOpacity={0.4} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.6} />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }} />
              <YAxis
                yAxisId="left"
                stroke="#ff5745"
                tick={{ fill: '#ff5745', fontSize: 12, fontWeight: 700 }}
                label={{ value: 'Admissions', angle: -90, position: 'insideLeft', fill: '#ff5745', fontSize: 11, fontWeight: 700 }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[0, 200]}
                stroke="#475569"
                tick={{ fill: '#475569', fontSize: 12, fontWeight: 700 }}
                label={{ value: 'Target %', angle: 90, position: 'insideRight', fill: '#475569', fontSize: 11, fontWeight: 700 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine yAxisId="right" y={100} stroke="#10b981" strokeDasharray="4 4" label={{ value: '100% Target Met', fill: '#10b981', fontSize: 10, fontWeight: 700 }} />
              <Bar yAxisId="left" dataKey="admissions" fill="url(#neuBarCoral)" radius={[8, 8, 0, 0]} maxBarSize={40} />
              <Line yAxisId="right" type="monotone" dataKey="achievement" stroke="#1e293b" strokeWidth={3.5} dot={{ r: 5, fill: '#ff5745', stroke: '#ffffff', strokeWidth: 2 }} activeDot={{ r: 7 }} />
            </ComposedChart>
          ) : activeTab === 'admissions' ? (
            <BarChart data={chartData} margin={{ top: 15, right: 20, bottom: 20, left: 0 }}>
              <defs>
                <linearGradient id="neuBarSingle" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff5745" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#ff7e5f" stopOpacity={0.4} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.6} />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }} />
              <YAxis stroke="#ff5745" tick={{ fill: '#ff5745', fontSize: 12, fontWeight: 700 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="admissions" fill="url(#neuBarSingle)" radius={[8, 8, 0, 0]} maxBarSize={48} />
            </BarChart>
          ) : (
            <LineChart data={chartData} margin={{ top: 15, right: 20, bottom: 20, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.6} />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }} />
              <YAxis domain={[0, 200]} stroke="#475569" tick={{ fill: '#475569', fontSize: 12, fontWeight: 700 }} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={thresholds.needsImprovementMax} stroke="#f43f5e" strokeDasharray="3 3" label={{ value: 'Needs Improvement', fill: '#f43f5e', fontSize: 10, fontWeight: 600 }} />
              <ReferenceLine y={thresholds.progressingMax} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'Progressing', fill: '#f59e0b', fontSize: 10, fontWeight: 600 }} />
              <ReferenceLine y={100} stroke="#10b981" strokeDasharray="4 4" label={{ value: '100% Target Met', fill: '#10b981', fontSize: 10, fontWeight: 700 }} />
              <Line type="monotone" dataKey="achievement" stroke="#ff5745" strokeWidth={3.5} dot={{ r: 5, fill: '#ff5745', stroke: '#ffffff', strokeWidth: 2 }} activeDot={{ r: 8 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Legend & Threshold Badges */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-600 font-semibold">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5745]" /> Admissions Count
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#1e293b]" /> Target % Curve
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="px-2.5 py-1 rounded-full neu-btn text-rose-600 border border-white">
            0-{thresholds.needsImprovementMax}% Needs Improvement
          </span>
          <span className="px-2.5 py-1 rounded-full neu-btn text-amber-600 border border-white">
            {thresholds.needsImprovementMax + 1}-{thresholds.progressingMax}% Progressing
          </span>
          <span className="px-2.5 py-1 rounded-full neu-btn text-sky-600 border border-white">
            {thresholds.progressingMax + 1}-{thresholds.nearTargetMax}% Near Target
          </span>
          <span className="px-2.5 py-1 rounded-full neu-btn text-emerald-600 border border-white">
            100% Achieved
          </span>
          <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#ff5745] to-[#f6416c] text-white shadow-sm">
            &gt;100% Exceeded
          </span>
        </div>
      </div>
    </div>
  );
}
