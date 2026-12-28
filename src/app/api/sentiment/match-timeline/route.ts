import { moodsForMatch } from '@/lib/archive';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const matchId = request.nextUrl.searchParams.get('match_id') ?? '';
  const nation = request.nextUrl.searchParams.get('nation') ?? '';
  if (!matchId || !nation) {
    return NextResponse.json({ error: 'match_id and nation query params are required' }, { status: 400 });
  }
  return NextResponse.json(moodsForMatch(matchId, nation));
}
