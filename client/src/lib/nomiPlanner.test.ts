import test from 'node:test';
import assert from 'node:assert/strict';
import { buildNomiPlan } from './nomiPlanner';

test('buildNomiPlan routes short hour visits to Lower Dharamkot Road by default', () => {
  const plan = buildNomiPlan({
    duration: 'hours',
    interests: ['work', 'cafe'],
    companion: 'solo',
  });
  assert.equal(plan.recommendedSpaceSlug, 'lower-dharamkot');
  assert.equal(plan.dailyRhythm.length, 4);
  assert.ok(!plan.summary.includes('\u2014'));
});

test('buildNomiPlan routes weeks or wellness visits to Patedor', () => {
  const plan = buildNomiPlan({
    duration: 'weeks',
    interests: ['work', 'wellness'],
    companion: 'solo',
  });
  assert.equal(plan.recommendedSpaceSlug, 'patedor');
  assert.equal(plan.dailyRhythm[0].pillar, 'Move');
});

test('buildNomiPlan respects explicit space preference', () => {
  const plan = buildNomiPlan({
    duration: 'months',
    interests: ['community'],
    companion: 'couple',
    preferredSpace: 'bhagsu',
  });
  assert.equal(plan.recommendedSpaceSlug, 'bhagsu');
});
