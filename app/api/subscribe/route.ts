import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { receipt, platform } = await req.json();
  // TODO: Validate with Apple/Google receipt verification
  // For now, return success for testing
  return NextResponse.json({ valid: true, plan: 'pro', expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() });
}
