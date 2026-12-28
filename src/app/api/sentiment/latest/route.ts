import { NextResponse } from 'next/server';
import { latestMoodsByMatch } from '@/lib/archive';

export async function GET() {
  return NextResponse.json(latestMoodsByMatch());
}
