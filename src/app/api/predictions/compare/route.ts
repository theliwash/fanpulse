import { NextRequest, NextResponse } from 'next/server';
import { latestMoodsByMatch, predictionsForMatch } from '@/lib/archive';

export async function GET(request: NextRequest) {
  const matchId = request.nextUrl.searchParams.get('match_id');
  if (!matchId) {
    return NextResponse.json({ error: 'Missing match_id query parameter' }, { status: 400 });
  }
  return NextResponse.json({
    predictions: predictionsForMatch(matchId),
    afterMatch: latestMoodsByMatch()[matchId] ?? [],
  });
}
