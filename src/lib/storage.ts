import fs from 'fs';
import path from 'path';
import {
  MonthlyPerformance,
  ThresholdConfig,
  PerformanceStats,
  PerformanceTier,
  ContactSubmission,
} from '@/types/portfolio';
import { INITIAL_PERFORMANCE_DATA, INITIAL_THRESHOLDS } from '@/data/initialData';

// Paths
const LOCAL_DATA_DIR = path.join(process.cwd(), 'data');
const TMP_DATA_DIR = path.join('/tmp', 'portfolio-data');

// In-memory cache for ultra-fast serverless execution
let memoryPerformance: MonthlyPerformance[] | null = null;
let memoryThresholds: ThresholdConfig | null = null;
let memoryMessages: ContactSubmission[] = [];

// Determine writable directory
function getWritableDir(): string {
  if (process.env.VERCEL) {
    if (!fs.existsSync(TMP_DATA_DIR)) {
      try {
        fs.mkdirSync(TMP_DATA_DIR, { recursive: true });
      } catch (e) {
        // Fallback
      }
    }
    return TMP_DATA_DIR;
  }

  if (!fs.existsSync(LOCAL_DATA_DIR)) {
    try {
      fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    } catch (e) {
      // Fallback
    }
  }
  return LOCAL_DATA_DIR;
}

// ----------------- Supabase Helper (Optional Cloud DB) -----------------
export const isSupabaseConfigured = (): boolean => {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(url && key);
};

// ----------------- Performance Records -----------------

export function getPerformanceData(): MonthlyPerformance[] {
  // 1. Return in-memory if present
  if (memoryPerformance && memoryPerformance.length > 0) {
    return memoryPerformance;
  }

  // 2. Check /tmp on Vercel
  if (process.env.VERCEL) {
    const tmpFile = path.join(TMP_DATA_DIR, 'performance.json');
    if (fs.existsSync(tmpFile)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(tmpFile, 'utf-8'));
        if (Array.isArray(parsed) && parsed.length > 0) {
          memoryPerformance = parsed;
          return parsed;
        }
      } catch (e) {}
    }
  }

  // 3. Check bundled data directory
  const localFile = path.join(LOCAL_DATA_DIR, 'performance.json');
  if (fs.existsSync(localFile)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(localFile, 'utf-8'));
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryPerformance = parsed;
        return parsed;
      }
    } catch (e) {
      console.error('Error reading bundled performance data:', e);
    }
  }

  memoryPerformance = INITIAL_PERFORMANCE_DATA;
  return INITIAL_PERFORMANCE_DATA;
}

export function savePerformanceData(data: MonthlyPerformance[]): boolean {
  memoryPerformance = data;

  const targetDir = getWritableDir();
  const targetFile = path.join(targetDir, 'performance.json');
  const tempFile = `${targetFile}.tmp`;

  try {
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempFile, targetFile);
    return true;
  } catch (err) {
    // If running in a read-only environment without /tmp access, in-memory cache still updated
    console.warn('Persistent disk write warning (operating via memory cache):', err);
    return true;
  }
}

// ----------------- Threshold Config -----------------

export function getThresholdConfig(): ThresholdConfig {
  if (memoryThresholds) {
    return memoryThresholds;
  }

  if (process.env.VERCEL) {
    const tmpFile = path.join(TMP_DATA_DIR, 'thresholds.json');
    if (fs.existsSync(tmpFile)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(tmpFile, 'utf-8'));
        memoryThresholds = parsed;
        return parsed;
      } catch (e) {}
    }
  }

  const localFile = path.join(LOCAL_DATA_DIR, 'thresholds.json');
  if (fs.existsSync(localFile)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(localFile, 'utf-8'));
      memoryThresholds = parsed;
      return parsed;
    } catch (e) {
      console.error('Error reading thresholds config:', e);
    }
  }

  memoryThresholds = INITIAL_THRESHOLDS;
  return INITIAL_THRESHOLDS;
}

export function saveThresholdConfig(config: ThresholdConfig): boolean {
  memoryThresholds = config;

  const targetDir = getWritableDir();
  const targetFile = path.join(targetDir, 'thresholds.json');
  const tempFile = `${targetFile}.tmp`;

  try {
    fs.writeFileSync(tempFile, JSON.stringify(config, null, 2), 'utf-8');
    fs.renameSync(tempFile, targetFile);
    return true;
  } catch (err) {
    console.warn('Persistent thresholds write warning:', err);
    return true;
  }
}

// ----------------- Admin Auth -----------------

export interface AuthConfig {
  adminPin: string;
  sessionSecret: string;
}

const DEFAULT_AUTH: AuthConfig = {
  adminPin: process.env.ADMIN_PIN || 'vansh@2026',
  sessionSecret: process.env.ADMIN_SESSION_SECRET || 'vansh-chauhan-secure-portfolio-token-2026',
};

export function getAuthConfig(): AuthConfig {
  return {
    adminPin: process.env.ADMIN_PIN || DEFAULT_AUTH.adminPin,
    sessionSecret: process.env.ADMIN_SESSION_SECRET || DEFAULT_AUTH.sessionSecret,
  };
}

export function verifyAdminPin(pin: string): boolean {
  const config = getAuthConfig();
  return pin.trim() === config.adminPin.trim();
}

// ----------------- Contact Messages -----------------

export function getContactSubmissions(): ContactSubmission[] {
  if (memoryMessages.length > 0) {
    return memoryMessages;
  }

  if (process.env.VERCEL) {
    const tmpFile = path.join(TMP_DATA_DIR, 'messages.json');
    if (fs.existsSync(tmpFile)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(tmpFile, 'utf-8'));
        if (Array.isArray(parsed)) {
          memoryMessages = parsed;
          return parsed;
        }
      } catch (e) {}
    }
  }

  const localFile = path.join(LOCAL_DATA_DIR, 'messages.json');
  if (fs.existsSync(localFile)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(localFile, 'utf-8'));
      if (Array.isArray(parsed)) {
        memoryMessages = parsed;
        return parsed;
      }
    } catch (e) {}
  }

  return [];
}

export function saveContactSubmission(submission: ContactSubmission): boolean {
  memoryMessages.unshift(submission);

  const targetDir = getWritableDir();
  const targetFile = path.join(targetDir, 'messages.json');

  try {
    const list = getContactSubmissions();
    fs.writeFileSync(targetFile, JSON.stringify(list, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.warn('Persistent message write warning:', err);
    return true;
  }
}
