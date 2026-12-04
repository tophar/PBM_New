import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePath, resolveRoute, LEGACY_REDIRECTS } from './router';

test('normalizePath cleans trailing slashes and query strings', () => {
  assert.equal(normalizePath('/platform/'), '/platform');
  assert.equal(normalizePath('/platform/tour?step=2#detail'), '/platform/tour');
  assert.equal(normalizePath('/'), '/');
  assert.equal(normalizePath(''), '/');
});

test('resolveRoute resolves all legacy URLs to canonical routes', () => {
  for (const [legacy, expected] of Object.entries(LEGACY_REDIRECTS)) {
    const resolved = resolveRoute(legacy);
    assert.equal(resolved.canonicalPath, expected);
    assert.equal(resolved.redirectedFrom, legacy);
  }
});

test('resolveRoute builds accurate breadcrumbs for module and project detail pages', () => {
  const costRoute = resolveRoute('/platform/cost-control');
  assert.equal(costRoute.canonicalPath, '/platform/cost-control');
  assert.equal(costRoute.breadcrumbs.length, 3);
  assert.equal(costRoute.breadcrumbs[2].label, 'Project Expenditure & Cost Control');

  const projectRoute = resolveRoute('/projects/mcculloch-circle-custom-home');
  assert.equal(projectRoute.canonicalPath, '/projects/mcculloch-circle-custom-home');
  assert.equal(projectRoute.breadcrumbs.length, 3);
  assert.equal(projectRoute.breadcrumbs[2].label, 'McCulloch Circle Custom Home');

  const atlantisRoute = resolveRoute('/projects/atlantis-tower');
  assert.equal(atlantisRoute.canonicalPath, '/projects/atlantis-tower');
  assert.equal(atlantisRoute.breadcrumbs.length, 3);
  assert.equal(atlantisRoute.breadcrumbs[2].label, 'Atlantis Tower');
});

test('resolveRoute returns 404 metadata for unknown paths', () => {
  const unknown = resolveRoute('/non-existent-route');
  assert.equal(unknown.canonicalPath, '/404');
});
