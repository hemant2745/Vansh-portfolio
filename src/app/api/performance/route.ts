import { NextRequest, NextResponse } from 'next/server';
import {
  getPerformanceData,
  savePerformanceData,
  getThresholdConfig,
  getAuthConfig,
} from '@/lib/storage';
import { computePerformanceStats } from '@/lib/performanceUtils';
import { MonthlyPerformance } from '@/types/portfolio';

export async function GET() {
  try {
    const months = getPerformanceData();
    const thresholds = getThresholdConfig();
    const stats = computePerformanceStats(months, thresholds);

    return NextResponse.json({
      success: true,
      data: {
        months,
        thresholds,
        stats,
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch performance data' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization') || req.headers.get('x-admin-key');
    const authConfig = getAuthConfig();

    const token = authHeader?.replace('Bearer ', '').trim();
    if (token !== authConfig.sessionSecret && token !== authConfig.adminPin) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: Invalid Admin Credentials' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { months } = body;

    if (!Array.isArray(months)) {
      return NextResponse.json(
        { success: false, error: 'Invalid payload: months must be an array' },
        { status: 400 }
      );
    }

    // Clean and validate monthly records
    const cleanedMonths: MonthlyPerformance[] = months.map((m: any) => ({
      id: String(m.id),
      month: String(m.month),
      year: Number(m.year) || 2026,
      label: String(m.label || `${m.month} ${m.year}`),
      admissions:
        m.admissions === null || m.admissions === undefined || m.admissions === ''
          ? null
          : Math.max(0, parseInt(m.admissions, 10)),
      targetAchievement:
        m.targetAchievement === null ||
        m.targetAchievement === undefined ||
        m.targetAchievement === ''
          ? null
          : Math.max(0, parseFloat(m.targetAchievement)),
      targetAdmissions:
        m.targetAdmissions !== undefined && m.targetAdmissions !== null && m.targetAdmissions !== ''
          ? Math.max(0, parseInt(m.targetAdmissions, 10))
          : null,
      notes: m.notes ? String(m.notes) : undefined,
      updatedAt: new Date().toISOString(),
    }));

    const saved = savePerformanceData(cleanedMonths);
    if (!saved) {
      return NextResponse.json(
        { success: false, error: 'Failed to persist records to database' },
        { status: 500 }
      );
    }

    const thresholds = getThresholdConfig();
    const stats = computePerformanceStats(cleanedMonths, thresholds);

    return NextResponse.json({
      success: true,
      message: 'Monthly performance data updated successfully',
      data: {
        months: cleanedMonths,
        thresholds,
        stats,
      },
    });
  } catch (error) {
    console.error('API Save Error:', error);
    return NextResponse.json(
      { success: false, error: 'Server error while saving performance' },
      { status: 500 }
    );
  }
}
