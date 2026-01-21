import { NextResponse } from 'next/server';
import { PROFILES } from '@/config/profiles';

export async function GET() {
  return NextResponse.json({
    success: true,
    profiles: Object.values(PROFILES).filter(p => p.enabled)
  });
}
