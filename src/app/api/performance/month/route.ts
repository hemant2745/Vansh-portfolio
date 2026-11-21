import { NextRequest, NextResponse } from 'next/server';
import {
  getPerformanceData,
  savePerformanceData,
  getThresholdConfig,
  getAuthConfig,
} from '@/lib/storage';
import { computePerformanceStats } from '@/lib/performanceUtils';
import { MonthlyPerformance } from '@/types/portfolio';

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
    const { month, year } = body;

    if (!month || !year) {
      return NextResponse.json(
        { success: false, error: 'Month and Year are required' },
        { status: 400 }
      );
    }

    const currentMonths = getPerformanceData();
    const monthNum = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ].indexOf(month) + 1;

    const id = `${year}-${String(monthNum).padStart(2, '0')}`;

    if (currentMonths.some((m) => m.id === id || m.label.toLowerCase() === `${month} ${year}`.toLowerCase())) {
      return NextResponse.json(
        { success: false, error: 'A record for this month already exists' },
        { status: 409 }
      );
    }

    const newRecord: MonthlyPerformance = {
      id,
      month,
      year: Number(year),
      label: `${month} ${year}`,
      admissions: null,
      targetAchievement: null,
      updatedAt: new Date().toISOString(),
    };

    const updatedMonths = [...currentMonths, newRecord];
    savePerformanceData(updatedMonths);

    const thresholds = getThresholdConfig();
    const stats = computePerformanceStats(updatedMonths, thresholds);

    return NextResponse.json({
      success: true,
      message: `Added new month ${newRecord.label} successfully`,
      data: {
        months: updatedMonths,
        thresholds,
        stats,
      },
    });
  } catch (error) {
    console.error('Add month error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add month' },
      { status: 500 }
    );
  }
}
