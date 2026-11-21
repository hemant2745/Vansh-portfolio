export interface MonthlyPerformance {
  id: string; // e.g. "2026-04"
  month: string; // "April"
  year: number; // 2026
  label: string; // "April 2026"
  admissions: number | null; // null represents unentered/blank ("--")
  targetAchievement: number | null; // percentage e.g. 85 or null
  targetAdmissions?: number | null;
  notes?: string;
  updatedAt?: string;
}

export interface ThresholdConfig {
  needsImprovementMax: number; // Default 49 -> 0-49%
  progressingMax: number; // Default 74 -> 50-74%
  nearTargetMax: number; // Default 99 -> 75-99%
  targetAchievedMax: number; // Default 100 -> 100%
  // > 100% is Target Exceeded
}

export type PerformanceTier = 
  | 'unentered'
  | 'needs_improvement' 
  | 'progressing' 
  | 'near_target' 
  | 'target_achieved' 
  | 'target_exceeded';

export interface PerformanceStats {
  totalAdmissions: number | null;
  averageAchievement: number | null;
  highestMonth: {
    month: string;
    admissions: number;
    achievement: number;
  } | null;
  recordedMonthsCount: number;
  totalMonthsCount: number;
  overallStatus: PerformanceTier;
}

export interface UniversityItem {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  offerings: string[];
  accreditation?: string;
  logo: string;
  brandColor: string;
  glowColor: string;
  officialSite?: string;
  badge?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  isCurrent?: boolean;
  responsibilities: string[];
  keyImpact?: string;
  badge?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  specialization?: string;
  duration: string;
  location?: string;
  description?: string;
  logoText: string;
}

export interface ResearchItem {
  title: string;
  publication: string;
  status: string;
  paperContext: string;
  researchInterests: string[];
  ieeeUrl?: string;
}

export interface ProjectItem {
  name: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  keyHighlights: string[];
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
