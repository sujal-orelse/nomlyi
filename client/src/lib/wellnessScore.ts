export type WellnessPillar = 'Move' | 'Focus' | 'Explore' | 'Connect';

export interface JournalEntry {
  id: string;
  pillar: WellnessPillar;
  title: string;
  note: string;
  isFreeActivity: boolean;
  dateISO: string;
}

export interface WellnessScoreBreakdown {
  total: number;
  pillars: Record<WellnessPillar, number>;
  entryCount: number;
  freeEntryCount: number;
  reflection: string;
}

const POINTS_PER_ENTRY = 9;
const MAX_PILLAR_SCORE = 25;

/**
 * Calculates a Nomlyi One participation score (0 to 100) across Move, Focus, Explore, and Connect.
 * Free activities and paid sessions are weighted identically - spending never adds extra points.
 */
export function calculateWellnessScore(entries: JournalEntry[]): WellnessScoreBreakdown {
  const pillars: Record<WellnessPillar, number> = {
    Move: 0,
    Focus: 0,
    Explore: 0,
    Connect: 0,
  };

  let freeEntryCount = 0;

  for (const entry of entries) {
    if (entry.isFreeActivity) {
      freeEntryCount += 1;
    }
    pillars[entry.pillar] = Math.min(MAX_PILLAR_SCORE, pillars[entry.pillar] + POINTS_PER_ENTRY);
  }

  const total = pillars.Move + pillars.Focus + pillars.Explore + pillars.Connect;

  let reflection = 'Log your first small choice today - a quiet walk, a focused hour, or tea with a neighbour.';
  if (total >= 75) {
    reflection = 'A balanced, unhurried rhythm across movement, focus, curiosity, and company.';
  } else if (total >= 45) {
    reflection = 'Your week is taking shape gently - consider adding a moment in whichever rhythm feels quieter.';
  } else if (total > 0) {
    reflection = 'Small choices add up calmly. Notice what restored your energy most today.';
  }

  return {
    total,
    pillars,
    entryCount: entries.length,
    freeEntryCount,
    reflection,
  };
}
