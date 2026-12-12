import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cn,
  clampMagneticOffset,
  getRouteMeta,
  NOMLYI_FACTS,
  routeHasDarkHero,
  SITEMAP_ROUTES,
} from './utils';

test('cn combines truthy class names and ignores falsy values', () => {
  assert.equal(cn('px-4', false, null, undefined, 'py-2', 'text-ink'), 'px-4 py-2 text-ink');
});

test('routeHasDarkHero identifies home, Nomlyi One, and Teams routes', () => {
  assert.equal(routeHasDarkHero('/'), true);
  assert.equal(routeHasDarkHero('/one'), true);
  assert.equal(routeHasDarkHero('/teams'), true);
  assert.equal(routeHasDarkHero('/spaces'), false);
  assert.equal(routeHasDarkHero('/about'), false);
});

test('getRouteMeta resolves static and dynamic space routes without em-dashes', () => {
  assert.equal(getRouteMeta('/')?.title, 'Nomlyi - Intentional Living in the Dharamshala Hills');
  assert.equal(getRouteMeta('/spaces/patedor')?.path, '/spaces/:slug');
  assert.equal(getRouteMeta('/non-existent-route'), undefined);
  for (const route of SITEMAP_ROUTES) {
    assert.ok(!route.title.includes('\u2014'), `Unexpected em-dash in ${route.title}`);
    assert.ok(!route.description.includes('\u2014'), `Unexpected em-dash in ${route.description}`);
  }
});

test('clampMagneticOffset constrains displacement within safe bounds', () => {
  assert.equal(clampMagneticOffset(0, 10, 0.25), 0);
  assert.equal(clampMagneticOffset(20, 10, 0.25), 5);
  assert.equal(clampMagneticOffset(120, 10, 0.25), 10);
  assert.equal(clampMagneticOffset(-120, 10, 0.25), -10);
});

test('sitemap covers all 20 named Nomlyi routes and core brand facts', () => {
  const paths = new Set(SITEMAP_ROUTES.map((r) => r.path));
  const required = [
    '/',
    '/spaces',
    '/spaces/:slug',
    '/stays',
    '/work',
    '/wellness',
    '/cafes',
    '/experiences',
    '/events',
    '/teams',
    '/sabbaticals',
    '/destinations',
    '/nomi',
    '/one',
    '/community',
    '/about',
    '/partners',
    '/contact',
    '/privacy',
    '/terms',
  ];
  for (const route of required) {
    assert.ok(paths.has(route), `Missing required route ${route}`);
  }
  assert.equal(NOMLYI_FACTS.locations.length, 3);
  assert.equal(NOMLYI_FACTS.email, 'info@nomlyi.com');
  assert.equal(NOMLYI_FACTS.phone, '+91 95998 01900');
});
