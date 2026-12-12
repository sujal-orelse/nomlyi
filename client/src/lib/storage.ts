import type { JournalEntry } from './wellnessScore';

export interface StoredEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  space: string;
  interest: string;
  dates: string;
  type: 'stay' | 'work' | 'team' | 'partner' | 'general';
  message: string;
  createdAt: string;
}

export interface OneMemberState {
  name: string;
  email: string;
  entries: JournalEntry[];
}

const KEYS = {
  enquiries: 'nomlyi_enquiries_v1',
  subscribers: 'nomlyi_subscribers_v1',
  oneMember: 'nomlyi_one_member_v1',
} as const;

export const DEFAULT_ONE_ENTRIES: JournalEntry[] = [
  {
    id: 'seed-1',
    pillar: 'Move',
    title: 'Morning walk along Satovari cedar path',
    note: 'Cool air and clear views across the ridge before opening email.',
    isFreeActivity: true,
    dateISO: '2026-12-08',
  },
  {
    id: 'seed-2',
    pillar: 'Focus',
    title: 'Three quiet hours at Lower Dharamkot Road table',
    note: 'Finished writing the winter product brief with phone tucked away.',
    isFreeActivity: true,
    dateISO: '2026-12-09',
  },
  {
    id: 'seed-3',
    pillar: 'Explore',
    title: 'Walked up to Bhagsunag waterfall before noon',
    note: 'Stopped for ginger lemon tea on the stone steps.',
    isFreeActivity: true,
    dateISO: '2026-12-09',
  },
  {
    id: 'seed-4',
    pillar: 'Connect',
    title: 'Sunset chai conversation on Bhagsu terrace',
    note: 'Met a designer and a writer staying for the month.',
    isFreeActivity: true,
    dateISO: '2026-12-10',
  },
];

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or storage restriction errors cleanly.
  }
}

export function saveEnquiry(payload: Omit<StoredEnquiry, 'id' | 'createdAt'>): StoredEnquiry {
  const existing = safeRead<StoredEnquiry[]>(KEYS.enquiries, []);
  const record: StoredEnquiry = {
    ...payload,
    id: `enq-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  safeWrite(KEYS.enquiries, [record, ...existing].slice(0, 30));
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('nomlyi:enquiry-saved'));
  }
  return record;
}

export function getEnquiries(): StoredEnquiry[] {
  return safeRead<StoredEnquiry[]>(KEYS.enquiries, []);
}

export function saveSubscriber(email: string): { email: string; alreadySubscribed: boolean } {
  const normalized = email.trim().toLowerCase();
  const existing = safeRead<string[]>(KEYS.subscribers, []);
  if (existing.includes(normalized)) {
    return { email: normalized, alreadySubscribed: true };
  }
  safeWrite(KEYS.subscribers, [normalized, ...existing]);
  return { email: normalized, alreadySubscribed: false };
}

export function loadOneMember(): OneMemberState | null {
  return safeRead<OneMemberState | null>(KEYS.oneMember, null);
}

export function saveOneMember(member: OneMemberState | null): void {
  safeWrite(KEYS.oneMember, member);
}
