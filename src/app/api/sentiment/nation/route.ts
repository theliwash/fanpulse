import { moodsForNation } from '@/lib/archive';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const nation = request.nextUrl.searchParams.get('nation') ?? '';
  if (!nation) {
    return NextResponse.json({ error: 'nation query param is required' }, { status: 400 });
  }
  return NextResponse.json(moodsForNation(nation));
}
