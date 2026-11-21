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
        badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.35)]',
        progressColor: '#a855f7',
        glowColor: 'rgba(168, 85, 247, 0.5)',
        textColor: 'text-purple-400',
        borderClass: 'border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.15)]',
      };
    case 'target_achieved':
      return {
        tier,
        label: 'Target Achieved',
        badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.3)]',
        progressColor: '#10b981',
        glowColor: 'rgba(16, 185, 129, 0.5)',
        textColor: 'text-emerald-400',
        borderClass: 'border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.15)]',
      };
    case 'near_target':
      return {
        tier,
        label: 'Near Target',
        badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.3)]',
        progressColor: '#06b6d4',
        glowColor: 'rgba(6, 182, 212, 0.4)',
        textColor: 'text-cyan-400',
        borderClass: 'border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.1)]',
      };
    case 'progressing':
      return {
        tier,
        label: 'Progressing',
        badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.25)]',
        progressColor: '#f59e0b',
        glowColor: 'rgba(245, 158, 11, 0.4)',
        textColor: 'text-amber-400',
        borderClass: 'border-amber-500/30',
      };
    case 'needs_improvement':
      return {
        tier,
        label: 'Needs Improvement',
        badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.25)]',
        progressColor: '#f43f5e',
        glowColor: 'rgba(244, 63, 94, 0.4)',
        textColor: 'text-rose-400',
        borderClass: 'border-rose-500/30',
      };
    case 'unentered':
    default:
      return {
        tier: 'unentered',
        label: 'Pending Record',
        badgeClass: 'bg-slate-800/60 text-slate-400 border-slate-700/50',
        progressColor: '#475569',
        glowColor: 'rgba(71, 85, 105, 0.2)',
        textColor: 'text-slate-400',
        borderClass: 'border-white/10 hover:border-cyan-500/30',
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
