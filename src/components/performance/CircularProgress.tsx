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
  size = 90,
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
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#1e293b"
          strokeWidth={strokeWidth}
          className="opacity-60"
        />

        {/* Foreground animated progress circle */}
        {!isUnentered && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={displayInfo.progressColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 6px ${displayInfo.glowColor})`,
            }}
          />
        )}
      </svg>

      {/* Central Value Display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {isUnentered ? (
          <span className="font-display font-bold text-slate-500 text-lg">--</span>
        ) : (
          <div className="leading-tight">
            <span className={`font-display font-black text-sm sm:text-base ${displayInfo.textColor}`}>
              {value}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
