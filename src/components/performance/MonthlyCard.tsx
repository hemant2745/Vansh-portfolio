'use client';

import React from 'react';
import { Calendar, Users, TrendingUp } from 'lucide-react';
import { MonthlyPerformance, ThresholdConfig } from '@/types/portfolio';
import { getTierForPercentage, getTierDisplayInfo } from '@/lib/performanceUtils';
import CircularProgress from './CircularProgress';

interface MonthlyCardProps {
  data: MonthlyPerformance;
  thresholds: ThresholdConfig;
  onEditMonth?: (data: MonthlyPerformance) => void;
}

export default function MonthlyCard({ data, thresholds, onEditMonth }: MonthlyCardProps) {
  const isUnentered =
    data.targetAchievement === null ||
    data.targetAchievement === undefined ||
    isNaN(data.targetAchievement);

  const tier = getTierForPercentage(data.targetAchievement, thresholds);
  const display = getTierDisplayInfo(tier);

  const admissionsDisplay =
    data.admissions !== null && data.admissions !== undefined
      ? data.admissions
      : '--';

  const achievementDisplay = !isUnentered ? `${data.targetAchievement}%` : '--';

  // Bar progress calculation
  const barWidth = isUnentered
    ? 0
    : Math.min(Math.max(data.targetAchievement ?? 0, 0), 100);

  return (
    <div
      className={`relative rounded-3xl p-5 sm:p-6 neu-card border border-white transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${display.borderClass}`}
    >
      {/* Top Header: Month Label & Status Badge */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#eef2f7] shadow-neu-flat flex items-center justify-center text-[#ff5745] border border-white">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-display font-bold text-slate-800 text-base tracking-wide">
                {data.label}
              </h4>
              <p className="text-[11px] text-slate-500 font-semibold">{data.year} Cycle</p>
            </div>
          </div>

          {/* Performance Status Badge */}
          <span
            className={`px-3 py-1 rounded-full text-[10px] tracking-wider uppercase ${display.badgeClass}`}
          >
            {display.label}
          </span>
        </div>

        {/* Primary Metrics Grid & Circular Gauge */}
        <div className="grid grid-cols-12 gap-3 items-center py-2">
          {/* Left: Sunken Readout Slots (Inspired by the input slots in the image) */}
          <div className="col-span-7 space-y-2.5">
            {/* Admissions Count */}
            <div className="p-2.5 rounded-2xl neu-inset">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-bold">
                <Users className="w-3.5 h-3.5 text-[#ff5745]" />
                <span>Admissions</span>
              </div>
              <div className="mt-0.5 flex items-baseline gap-1">
                <span className="font-display font-black text-2xl text-slate-800">
                  {admissionsDisplay}
                </span>
                {data.admissions !== null && (
                  <span className="text-[10px] text-slate-500 font-bold">enrolled</span>
                )}
              </div>
            </div>

            {/* Target Achievement */}
            <div className="p-2.5 rounded-2xl neu-inset">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-bold">
                <TrendingUp className="w-3.5 h-3.5 text-[#ff5745]" />
                <span>Target Progress</span>
              </div>
              <div className="mt-0.5">
                <span
                  className={`font-display font-black text-2xl ${
                    isUnentered ? 'text-slate-400' : 'text-[#ff5745]'
                  }`}
                >
                  {achievementDisplay}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Circular Gauge */}
          <div className="col-span-5 flex justify-center">
            <CircularProgress
              value={data.targetAchievement}
              thresholds={thresholds}
              size={84}
              strokeWidth={7}
            />
          </div>
        </div>
      </div>

      {/* Bottom: Sunken Progress Trough (like the slider slot in reference image) */}
      <div className="mt-4 pt-3 border-t border-slate-200/80 space-y-2">
        <div className="flex justify-between text-[11px] text-slate-600 font-bold">
          <span>Target Progress</span>
          <span className="text-[#ff5745]">{achievementDisplay}</span>
        </div>

        {/* Recessed Linear Progress Bar */}
        <div className="w-full h-3 rounded-full neu-inset p-0.5 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#ff5745] to-[#f6416c] transition-all duration-1000 ease-out shadow-sm"
            style={{ width: `${barWidth}%` }}
          />
        </div>

        {/* Quick Edit shortcut if handler provided */}
        {onEditMonth && (
          <button
            onClick={() => onEditMonth(data)}
            className="w-full text-center text-[10px] font-bold text-slate-400 hover:text-[#ff5745] pt-1 transition-colors"
          >
            Modify record &rarr;
          </button>
        )}
      </div>
    </div>
  );
}
