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
      className={`relative rounded-3xl p-5 sm:p-6 backdrop-blur-xl bg-slate-900/70 border transition-all duration-300 group hover:-translate-y-1 ${display.borderClass} flex flex-col justify-between`}
    >
      {/* Top Header: Month Label & Status Badge */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-slate-800/80 border border-white/10 flex items-center justify-center text-cyan-400">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-base tracking-wide">
                {data.label}
              </h4>
              <p className="text-[11px] text-slate-400 font-medium">{data.year} Cycle</p>
            </div>
          </div>

          {/* Performance Status Badge */}
          <span
            className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${display.badgeClass}`}
          >
            {display.label}
          </span>
        </div>

        {/* Primary Metrics Grid & Circular Gauge */}
        <div className="grid grid-cols-12 gap-3 items-center py-2">
          {/* Left: Numbers (Admissions & Target %) */}
          <div className="col-span-7 space-y-3">
            {/* Admissions Count */}
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                <Users className="w-3.5 h-3.5 text-cyan-400" />
                <span>Admissions</span>
              </div>
              <div className="mt-0.5 flex items-baseline gap-1">
                <span className="font-display font-black text-2xl text-white">
                  {admissionsDisplay}
                </span>
                {data.admissions !== null && (
                  <span className="text-[10px] text-slate-400 font-medium">enrolled</span>
                )}
              </div>
            </div>

            {/* Target Achievement */}
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
                <span>Target Achievement</span>
              </div>
              <div className="mt-0.5">
                <span
                  className={`font-display font-black text-2xl ${
                    isUnentered ? 'text-slate-500' : display.textColor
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

      {/* Bottom: Horizontal Progress Bar & Config Note */}
      <div className="mt-4 pt-3 border-t border-white/5 space-y-2">
        <div className="flex justify-between text-[11px] text-slate-400 font-medium">
          <span>Target Progress</span>
          <span className={display.textColor}>{achievementDisplay}</span>
        </div>

        {/* Linear Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden relative">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: `${barWidth}%`,
              backgroundColor: display.progressColor,
              boxShadow: `0 0 10px ${display.glowColor}`,
            }}
          />
        </div>

        {/* Quick Edit shortcut if handler provided */}
        {onEditMonth && (
          <button
            onClick={() => onEditMonth(data)}
            className="w-full text-center text-[10px] font-semibold text-slate-500 hover:text-cyan-400 pt-1 transition-colors"
          >
            Click to modify record &rarr;
          </button>
        )}
      </div>
    </div>
  );
}
