import { NextRequest, NextResponse } from 'next/server';
import { saveContactSubmission, getContactSubmissions } from '@/lib/storage';
import { ContactSubmission } from '@/types/portfolio';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and message are required fields.' },
        { status: 400 }
      );
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const submission: ContactSubmission = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      subject: subject ? String(subject).trim() : 'Inquiry from Portfolio Website',
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
    };

    const saved = saveContactSubmission(submission);
    if (!saved) {
      return NextResponse.json(
        { success: false, error: 'Failed to record message.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received.',
      id: submission.id,
    });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Server error while processing your inquiry.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  const messages = getContactSubmissions();
  return NextResponse.json({
    success: true,
    count: messages.length,
    messages,
  });
}
