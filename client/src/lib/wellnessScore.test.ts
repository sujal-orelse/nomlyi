import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateWellnessScore, type JournalEntry } from './wellnessScore';

test('empty journal starts at zero with calm reflection', () => {
  const result = calculateWellnessScore([]);
  assert.equal(result.total, 0);
  assert.equal(result.entryCount, 0);
  assert.ok(!result.reflection.includes('\u2014'));
});

test('free activities and paid activities score identically', () => {
  const freeEntries: JournalEntry[] = [
    { id: '1', pillar: 'Move', title: 'Morning ridge walk', note: '', isFreeActivity: true, dateISO: '2026-12-10' },
    { id: '2', pillar: 'Connect', title: 'Sunset chai chat', note: '', isFreeActivity: true, dateISO: '2026-12-10' },
  ];
  const paidEntries: JournalEntry[] = [
    { id: '3', pillar: 'Move', title: 'Private yoga', note: '', isFreeActivity: false, dateISO: '2026-12-10' },
    { id: '4', pillar: 'Connect', title: 'Community supper', note: '', isFreeActivity: false, dateISO: '2026-12-10' },
  ];

  const freeScore = calculateWellnessScore(freeEntries);
  const paidScore = calculateWellnessScore(paidEntries);
  assert.equal(freeScore.total, paidScore.total);
  assert.equal(freeScore.total, 18);
  assert.equal(freeScore.freeEntryCount, 2);
});

test('pillar scores cap at 25 and total caps at 100', () => {
  const entries: JournalEntry[] = [];
  const pillars: Array<JournalEntry['pillar']> = ['Move', 'Focus', 'Explore', 'Connect'];
  for (const pillar of pillars) {
    for (let i = 0; i < 5; i += 1) {
      entries.push({
        id: `${pillar}-${i}`,
        pillar,
        title: 'Daily practice',
        note: '',
        isFreeActivity: true,
        dateISO: '2026-12-10',
      });
    }
  }
  const result = calculateWellnessScore(entries);
  assert.equal(result.pillars.Move, 25);
  assert.equal(result.total, 100);
});
