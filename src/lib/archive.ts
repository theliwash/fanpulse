import type { FootballMatchSummary } from '@/lib/football-types';
import matchesData from '@/data/matches.json';
import moodsData from '@/data/moods.json';
import predictionsData from '@/data/predictions.json';

// The tournament is over, so the site reads a saved copy of its results
// (src/data) instead of the football data service and the database.

export type MoodSnapshot = {
  id: string;
  match_id: string;
  nation: string;
  sentiment_score: number;
  mood_label: string;
  top_emotion: string;
  key_talking_point: string;
  created_at: string;
};

export type MatchPrediction = {
  id: string;
  match_id: string;
  nation: string;
  predicted_mood: string;
  predicted_score: number;
  reasoning: string;
  created_at: string;
};

// The football data service added shoot-out goals to the score of these four
// matches. This restores the real score and keeps the shoot-out separate.
const SHOOT_OUTS: Record<number, Pick<FootballMatchSummary, 'score' | 'penalties'>> = {
  // Germany v Paraguay
  537415: { score: { home: 1, away: 1 }, penalties: { home: 3, away: 4 } },
  // Netherlands v Morocco
  537418: { score: { home: 1, away: 1 }, penalties: { home: 2, away: 3 } },
  // Australia v Egypt
  537428: { score: { home: 1, away: 1 }, penalties: { home: 2, away: 4 } },
  // Switzerland v Colombia
  537382: { score: { home: 0, away: 0 }, penalties: { home: 4, away: 3 } },
};

export const matches: FootballMatchSummary[] = (matchesData as FootballMatchSummary[]).map(
  (match) => ({ ...match, ...SHOOT_OUTS[Number(match.id)] })
);

// Sorted oldest first.
const moods = moodsData as MoodSnapshot[];

// One prediction per team per match, all made before kick-off.
const predictions = predictionsData as MatchPrediction[];

export function moodsForNation(nation: string): MoodSnapshot[] {
  return moods.filter((m) => m.nation === nation);
}

export function moodsForMatch(matchId: string, nation: string): MoodSnapshot[] {
  return moods.filter((m) => m.match_id === matchId && m.nation === nation);
}

export function predictionsForMatch(matchId: string): MatchPrediction[] {
  return predictions.filter((p) => p.match_id === matchId);
}

// The last mood saved for each team in each match, grouped by match id.
export function latestMoodsByMatch(): Record<string, MoodSnapshot[]> {
  const latest = new Map<string, MoodSnapshot>();
  for (const mood of moods) {
    latest.set(`${mood.match_id}|${mood.nation}`, mood);
  }

  const byMatch: Record<string, MoodSnapshot[]> = {};
  for (const match of matches) {
    const found = [match.homeTeam, match.awayTeam]
      .map((team) => latest.get(`${match.id}|${team}`))
      .filter((mood): mood is MoodSnapshot => mood !== undefined);
    if (found.length > 0) byMatch[String(match.id)] = found;
  }
  return byMatch;
}
