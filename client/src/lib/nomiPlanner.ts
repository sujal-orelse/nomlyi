export type NomiDuration = 'hours' | 'days' | 'weeks' | 'months';
export type NomiCompanion = 'solo' | 'couple' | 'family' | 'team';
export type NomiInterest = 'work' | 'wellness' | 'cafe' | 'trails' | 'community' | 'rest';

export interface NomiRequest {
  duration: NomiDuration;
  interests: NomiInterest[];
  companion: NomiCompanion;
  preferredSpace?: 'patedor' | 'bhagsu' | 'lower-dharamkot' | 'help';
}

export interface NomiRhythmBlock {
  time: string;
  pillar: 'Move' | 'Focus' | 'Explore' | 'Connect';
  title: string;
  detail: string;
}

export interface NomiPlanResult {
  recommendedSpaceSlug: 'patedor' | 'bhagsu' | 'lower-dharamkot';
  recommendedSpaceName: string;
  headline: string;
  summary: string;
  dailyRhythm: NomiRhythmBlock[];
  hostNote: string;
}

/**
 * Rule-based visit planner for Meet Nomi.
 * Structured cleanly as an async-ready pure planner so an LLM backend call can replace it later.
 */
export function buildNomiPlan(input: NomiRequest): NomiPlanResult {
  const interests = input.interests.length > 0 ? input.interests : (['work', 'cafe'] as NomiInterest[]);
  const hasWellness = interests.includes('wellness') || interests.includes('rest');
  const hasTrails = interests.includes('trails');
  const hasCommunity = interests.includes('community') || interests.includes('cafe');
  const hasWork = interests.includes('work');

  let spaceSlug: 'patedor' | 'bhagsu' | 'lower-dharamkot' = 'patedor';
  if (input.preferredSpace && input.preferredSpace !== 'help') {
    spaceSlug = input.preferredSpace;
  } else if (input.duration === 'hours') {
    spaceSlug = 'lower-dharamkot';
  } else if (input.duration === 'days' && (hasCommunity || !hasWellness)) {
    spaceSlug = 'bhagsu';
  } else if (input.companion === 'team' || input.duration === 'weeks' || input.duration === 'months' || hasWellness) {
    spaceSlug = 'patedor';
  }

  const spaceNames: Record<'patedor' | 'bhagsu' | 'lower-dharamkot', string> = {
    patedor: 'Patedor (Satovari Road, Naddi)',
    bhagsu: 'Bhagsu (Dharamshala Hills)',
    'lower-dharamkot': 'Lower Dharamkot Road (Coworking Café)',
  };

  const durationHeadlines: Record<NomiDuration, string> = {
    hours: 'A grounded workday in the pine air',
    days: 'A restorative multi-day change of pace',
    weeks: 'A steady working chapter in the hills',
    months: 'An unhurried seasonal sabbatical rhythm',
  };

  const companionCopy: Record<NomiCompanion, string> = {
    solo: 'shaped for quiet independence with optional shared tables whenever you want company',
    couple: 'balanced with private morning space, hillside walks, and warm café evenings for two',
    family: 'paced gently with daylight rooms, accessible cedar walks, and flexible shared meals',
    team: 'coordinated around deep collaborative sessions, shared dinners, and room to breathe beyond the agenda',
  };

  const morningBlock: NomiRhythmBlock = hasWellness
    ? {
        time: '07:30',
        pillar: 'Move',
        title: 'Open-air yoga & cedar air',
        detail: 'Start with a 60-minute morning practice on the stone terrace or a slow stretch before screens open.',
      }
    : hasTrails
      ? {
          time: '07:30',
          pillar: 'Explore',
          title: 'Early footpath walk before the valley wakes',
          detail: 'Walk the Satovari pine path or Bhagsunag stream trail while the ridge light is still cool.',
        }
      : {
          time: '08:30',
          pillar: 'Move',
          title: 'Slow pour-over & daylight start',
          detail: 'Ease into the morning with single-estate coffee and mountain daylight on the terrace.',
        };

  const middayBlock: NomiRhythmBlock = hasWork
    ? {
        time: '10:00',
        pillar: 'Focus',
        title: 'Protected deep-work hours',
        detail: 'Settle at a cedar workstation with reliable connectivity, leaving the afternoon open for lighter calls.',
      }
    : {
        time: '10:30',
        pillar: 'Explore',
        title: 'Local field note outing',
        detail: 'Head out toward Upper Dharamkot craft lanes, Norbulingka gardens, or a sunlit reading bench.',
      };

  const afternoonBlock: NomiRhythmBlock = hasTrails
    ? {
        time: '16:30',
        pillar: 'Explore',
        title: 'Golden-hour ridge pause',
        detail: 'Step away from your desk for a 45-minute cedar loop toward Naddi or Upper Dharamkot.',
      }
    : {
        time: '16:30',
        pillar: 'Focus',
        title: 'Afternoon wrap & reading table',
        detail: 'Close the day cleanly with herbal tea, journaling, or a quiet final hour in the café.',
      };

  const eveningBlock: NomiRhythmBlock = hasCommunity
    ? {
        time: '19:00',
        pillar: 'Connect',
        title: 'Shared café table & hill conversation',
        detail: 'Join a seasonal dinner or sunset chai pause with fellow guests, or keep the evening entirely to yourself.',
      }
    : {
        time: '19:00',
        pillar: 'Move',
        title: 'Sound stillness & early mountain rest',
        detail: 'Unwind with an evening sound bath or a quiet dinner under cool cedar air.',
      };

  return {
    recommendedSpaceSlug: spaceSlug,
    recommendedSpaceName: spaceNames[spaceSlug],
    headline: durationHeadlines[input.duration],
    summary: `We suggest anchoring your visit at ${spaceNames[spaceSlug]} - ${companionCopy[input.companion]}.`,
    dailyRhythm: [morningBlock, middayBlock, afternoonBlock, eveningBlock],
    hostNote:
      'Guided planning today - share this rhythm with our host to confirm exact room dates, desks, and inclusions.',
  };
}
