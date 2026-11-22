import {
  MonthlyPerformance,
  ThresholdConfig,
  PerformanceTier,
  PerformanceStats,
} from '@/types/portfolio';

export interface TierDisplayInfo {
  tier: PerformanceTier;
  label: string;
  badgeClass: string;
  progressColor: string;
  glowColor: string;
  textColor: string;
  borderClass: string;
}

export function getTierForPercentage(
  percentage: number | null,
  thresholds: ThresholdConfig
): PerformanceTier {
  if (percentage === null || percentage === undefined || isNaN(percentage)) {
    return 'unentered';
  }

  if (percentage <= thresholds.needsImprovementMax) {
    return 'needs_improvement';
  }
  if (percentage <= thresholds.progressingMax) {
    return 'progressing';
  }
  if (percentage <= thresholds.nearTargetMax) {
    return 'near_target';
  }
  if (percentage === thresholds.targetAchievedMax) {
    return 'target_achieved';
  }
  return 'target_exceeded';
}

export function getTierDisplayInfo(
  tier: PerformanceTier
): TierDisplayInfo {
  switch (tier) {
    case 'target_exceeded':
      return {
        tier,
        label: 'Target Exceeded',
        badgeClass: 'bg-gradient-to-r from-[#ff5745] to-[#f6416c] text-white shadow-sm font-extrabold',
        progressColor: '#ff5745',
        glowColor: 'rgba(255, 87, 69, 0.4)',
        textColor: 'text-[#ff5745]',
        borderClass: 'border-l-4 border-l-[#ff5745]',
      };
    case 'target_achieved':
      return {
        tier,
        label: 'Target Achieved',
        badgeClass: 'bg-emerald-500 text-white font-extrabold shadow-sm',
        progressColor: '#10b981',
        glowColor: 'rgba(16, 185, 129, 0.4)',
        textColor: 'text-emerald-600',
        borderClass: 'border-l-4 border-l-emerald-500',
      };
    case 'near_target':
      return {
        tier,
        label: 'Near Target',
        badgeClass: 'bg-sky-500 text-white font-bold shadow-sm',
        progressColor: '#0284c7',
        glowColor: 'rgba(2, 132, 199, 0.3)',
        textColor: 'text-sky-600',
        borderClass: 'border-l-4 border-l-sky-500',
      };
    case 'progressing':
      return {
        tier,
        label: 'Progressing',
        badgeClass: 'bg-amber-500 text-white font-bold shadow-sm',
        progressColor: '#f59e0b',
        glowColor: 'rgba(245, 158, 11, 0.3)',
        textColor: 'text-amber-600',
        borderClass: 'border-l-4 border-l-amber-500',
      };
    case 'needs_improvement':
      return {
        tier,
        label: 'Needs Improvement',
        badgeClass: 'bg-rose-500 text-white font-bold shadow-sm',
        progressColor: '#f43f5e',
        glowColor: 'rgba(244, 63, 94, 0.3)',
        textColor: 'text-rose-600',
        borderClass: 'border-l-4 border-l-rose-500',
      };
    case 'unentered':
    default:
      return {
        tier: 'unentered',
        label: 'Pending Record',
        badgeClass: 'neu-inset-sm text-slate-500 font-semibold',
        progressColor: '#94a3b8',
        glowColor: 'rgba(148, 163, 184, 0.2)',
        textColor: 'text-slate-400',
        borderClass: 'border-white',
      };
  }
}

export function computePerformanceStats(
  months: MonthlyPerformance[],
  thresholds: ThresholdConfig
): PerformanceStats {
  const recorded = months.filter(
    (m) => m.admissions !== null && m.admissions !== undefined
  );
  const recordedAchievement = months.filter(
    (m) => m.targetAchievement !== null && m.targetAchievement !== undefined
  );

  if (recorded.length === 0 && recordedAchievement.length === 0) {
    return {
      totalAdmissions: null,
      averageAchievement: null,
      highestMonth: null,
      recordedMonthsCount: 0,
      totalMonthsCount: months.length,
      overallStatus: 'unentered',
    };
  }

  const totalAdmissions = recorded.length > 0
    ? recorded.reduce((acc, m) => acc + (m.admissions || 0), 0)
    : null;

  const averageAchievement = recordedAchievement.length > 0
    ? Math.round(
        recordedAchievement.reduce(
          (acc, m) => acc + (m.targetAchievement || 0),
          0
        ) / recordedAchievement.length
      )
    : null;

  let highestMonth: PerformanceStats['highestMonth'] = null;
  if (recorded.length > 0) {
    const top = [...recorded].sort(
      (a, b) => (b.admissions || 0) - (a.admissions || 0)
    )[0];
    highestMonth = {
      month: top.label,
      admissions: top.admissions || 0,
      achievement: top.targetAchievement || 0,
    };
  } else if (recordedAchievement.length > 0) {
    const top = [...recordedAchievement].sort(
      (a, b) => (b.targetAchievement || 0) - (a.targetAchievement || 0)
    )[0];
    highestMonth = {
      month: top.label,
      admissions: top.admissions || 0,
      achievement: top.targetAchievement || 0,
    };
  }

  const overallStatus = getTierForPercentage(averageAchievement, thresholds);

  return {
    totalAdmissions,
    averageAchievement,
    highestMonth,
    recordedMonthsCount: Math.max(recorded.length, recordedAchievement.length),
    totalMonthsCount: months.length,
    overallStatus,
  };
}
