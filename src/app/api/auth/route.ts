import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminPin, getAuthConfig } from '@/lib/storage';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { pin } = body;

    if (!pin) {
      return NextResponse.json(
        { success: false, error: 'Admin PIN is required' },
        { status: 400 }
      );
    }

    const isValid = verifyAdminPin(pin);
    if (!isValid) {
      return NextResponse.json(
        { success: false, error: 'Invalid PIN. Access denied.' },
        { status: 401 }
      );
    }

    const config = getAuthConfig();
    return NextResponse.json({
      success: true,
      message: 'Admin authenticated successfully',
      token: config.sessionSecret,
    });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { success: false, error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
