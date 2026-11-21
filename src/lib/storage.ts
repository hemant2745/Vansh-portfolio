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

const DATA_DIR = path.join(process.cwd(), 'data');
const PERF_FILE = path.join(DATA_DIR, 'performance.json');
const THRESHOLDS_FILE = path.join(DATA_DIR, 'thresholds.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const AUTH_FILE = path.join(DATA_DIR, 'auth.json');

// Ensure directory exists
function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// ----------------- Performance Records -----------------

export function getPerformanceData(): MonthlyPerformance[] {
  ensureDir();
  try {
    if (fs.existsSync(PERF_FILE)) {
      const content = fs.readFileSync(PERF_FILE, 'utf-8');
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error reading performance data:', err);
  }
  // Initialize default data if not present
  savePerformanceData(INITIAL_PERFORMANCE_DATA);
  return INITIAL_PERFORMANCE_DATA;
}

export function savePerformanceData(data: MonthlyPerformance[]): boolean {
  ensureDir();
  try {
    const tempFile = `${PERF_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempFile, PERF_FILE);
    return true;
  } catch (err) {
    console.error('Error saving performance data:', err);
    return false;
  }
}

// ----------------- Threshold Config -----------------

export function getThresholdConfig(): ThresholdConfig {
  ensureDir();
  try {
    if (fs.existsSync(THRESHOLDS_FILE)) {
      const content = fs.readFileSync(THRESHOLDS_FILE, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error reading threshold config:', err);
  }
  saveThresholdConfig(INITIAL_THRESHOLDS);
  return INITIAL_THRESHOLDS;
}

export function saveThresholdConfig(config: ThresholdConfig): boolean {
  ensureDir();
  try {
    const tempFile = `${THRESHOLDS_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(config, null, 2), 'utf-8');
    fs.renameSync(tempFile, THRESHOLDS_FILE);
    return true;
  } catch (err) {
    console.error('Error saving threshold config:', err);
    return false;
  }
}

// ----------------- Admin Auth -----------------

export interface AuthConfig {
  adminPin: string;
  sessionSecret: string;
}

const DEFAULT_AUTH: AuthConfig = {
  adminPin: process.env.ADMIN_PIN || 'vansh@2026',
  sessionSecret: 'vansh-chauhan-secure-portfolio-token-2026',
};

export function getAuthConfig(): AuthConfig {
  ensureDir();
  try {
    if (fs.existsSync(AUTH_FILE)) {
      const content = fs.readFileSync(AUTH_FILE, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error reading auth config:', err);
  }
  fs.writeFileSync(AUTH_FILE, JSON.stringify(DEFAULT_AUTH, null, 2), 'utf-8');
  return DEFAULT_AUTH;
}

export function verifyAdminPin(pin: string): boolean {
  const config = getAuthConfig();
  return pin.trim() === config.adminPin.trim();
}

// ----------------- Contact Messages -----------------

export function getContactSubmissions(): ContactSubmission[] {
  ensureDir();
  try {
    if (fs.existsSync(MESSAGES_FILE)) {
      const content = fs.readFileSync(MESSAGES_FILE, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error reading messages:', err);
  }
  return [];
}

export function saveContactSubmission(submission: ContactSubmission): boolean {
  ensureDir();
  try {
    const list = getContactSubmissions();
    list.unshift(submission);
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(list, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error saving contact submission:', err);
    return false;
  }
}
