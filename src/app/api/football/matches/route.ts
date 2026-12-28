import { NextResponse } from 'next/server';
import { matches } from '@/lib/archive';

export async function GET() {
  return NextResponse.json(matches);
}
