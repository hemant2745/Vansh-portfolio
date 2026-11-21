import { NextRequest, NextResponse } from 'next/server';
import {
  getPerformanceData,
  getThresholdConfig,
  saveThresholdConfig,
  getAuthConfig,
} from '@/lib/storage';
import { computePerformanceStats } from '@/lib/performanceUtils';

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
    const { thresholds } = body;

    if (!thresholds) {
      return NextResponse.json(
        { success: false, error: 'Missing threshold data' },
        { status: 400 }
      );
    }

    const updatedConfig = {
      needsImprovementMax: Number(thresholds.needsImprovementMax) || 49,
      progressingMax: Number(thresholds.progressingMax) || 74,
      nearTargetMax: Number(thresholds.nearTargetMax) || 99,
      targetAchievedMax: Number(thresholds.targetAchievedMax) || 100,
    };

    saveThresholdConfig(updatedConfig);

    const months = getPerformanceData();
    const stats = computePerformanceStats(months, updatedConfig);

    return NextResponse.json({
      success: true,
      message: 'Thresholds updated successfully',
      data: {
        thresholds: updatedConfig,
        stats,
      },
    });
  } catch (error) {
    console.error('Thresholds update error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update thresholds' },
      { status: 500 }
    );
  }
}
