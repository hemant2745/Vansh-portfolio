'use client';

import React from 'react';
import { getTierDisplayInfo, getTierForPercentage } from '@/lib/performanceUtils';
import { ThresholdConfig } from '@/types/portfolio';

interface CircularProgressProps {
  value: number | null;
  thresholds: ThresholdConfig;
  size?: number;
  strokeWidth?: number;
}

export default function CircularProgress({
  value,
  thresholds,
  size = 88,
  strokeWidth = 8,
}: CircularProgressProps) {
  const isUnentered = value === null || value === undefined || isNaN(value);
  const tier = getTierForPercentage(value, thresholds);
  const displayInfo = getTierDisplayInfo(tier);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Cap visible fill to 100% for stroke-dashoffset calculation
  const clampedVal = isUnentered ? 0 : Math.min(Math.max(value, 0), 100);
  const strokeDashoffset = circumference - (clampedVal / 100) * circumference;

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      {/* Sunken Neumorphic Circular Base (Matches the 75% circular gauge from the image) */}
      <div
        className="absolute rounded-full neu-inset"
        style={{ width: size - 4, height: size - 4 }}
      />

      <svg width={size} height={size} className="transform -rotate-90 relative z-10">
        <defs>
          <linearGradient id="coralProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff5745" />
            <stop offset="100%" stopColor="#f6416c" />
          </linearGradient>
          <linearGradient id="amberProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff7e5f" />
            <stop offset="100%" stopColor="#feb47b" />
          </linearGradient>
        </defs>

        {/* Recessed Track Ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />

        {/* Vibrant Gradient Progress Arc */}
        {!isUnentered && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="url(#coralProgressGrad)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        )}
      </svg>

      {/* Central Raised Bezel Display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20 pointer-events-none">
        <div className="w-[50px] h-[50px] rounded-full bg-[#eef2f7] shadow-neu-flat flex items-center justify-center border border-white">
          {isUnentered ? (
            <span className="font-display font-bold text-slate-400 text-sm">--</span>
          ) : (
            <span className="font-display font-black text-xs sm:text-sm text-[#ff5745]">
              {value}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
