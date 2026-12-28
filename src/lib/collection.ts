import { NextResponse } from 'next/server';

// The routes that collected new results during the tournament are switched off
// unless COLLECTION_ENABLED is set to "true".
export function collectionClosed(): NextResponse | null {
  if (process.env.COLLECTION_ENABLED === 'true') return null;
  return NextResponse.json(
    { error: 'World Cup 2026 has finished, so FanPulse no longer collects new results.' },
    { status: 410 }
  );
}
