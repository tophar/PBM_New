import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateDemoForm,
  validateContactForm,
  buildSafeAnalyticsEvent,
} from './validation';

test('validateDemoForm rejects empty required fields while keeping company optional', () => {
  const result = validateDemoForm({
    role: '',
    country: '',
    activeProjects: '',
    challenges: [],
    currentTools: [],
    name: '',
    company: '',
    email: '',
    phone: '',
    interestAreas: [],
    preferredDate: '',
    preferredTime: '',
    timezone: 'Africa/Lagos (WAT, +01:00)',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.role);
  assert.ok(result.errors.country);
  assert.ok(result.errors.activeProjects);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.preferredDate);
  assert.ok(result.errors.preferredTime);
  assert.equal(result.errors.company, undefined);
});

test('validateDemoForm accepts complete valid input with optional company and multi-selects omitted', () => {
  const result = validateDemoForm({
    role: 'Real Estate Developer / Owner',
    country: 'Nigeria',
    activeProjects: '6-15 projects',
    challenges: [],
    currentTools: [],
    name: 'Jordan Mensah',
    company: '',
    email: 'jordan@horizonbuilds.com',
    phone: '+234 803 555 0194',
    interestAreas: [],
    preferredDate: 'Monday 7 December',
    preferredTime: '10:00',
    timezone: 'Africa/Lagos (WAT, +01:00)',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('validateContactForm validates email and message length', () => {
  const bad = validateContactForm({
    name: 'Sam Patel',
    email: 'invalid-email',
    company: 'Apex GC',
    topic: 'Sales',
    message: 'Short',
  });
  assert.equal(bad.isValid, false);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.message);
});

test('buildSafeAnalyticsEvent strips PII and form field values', () => {
  const evt = buildSafeAnalyticsEvent('demo_submit_success', '/book-demo', {
    source: 'hero_cta',
    email: 'secret@company.com',
    name: 'Private Person',
    company: 'Secret LLC',
    phone: '+2348035550194',
    step: 2,
  });

  assert.equal(evt.event, 'demo_submit_success');
  assert.equal(evt.metadata?.source, 'hero_cta');
  assert.equal(evt.metadata?.step, 2);
  assert.equal(evt.metadata?.email, undefined);
  assert.equal(evt.metadata?.name, undefined);
  assert.equal(evt.metadata?.company, undefined);
  assert.equal(evt.metadata?.phone, undefined);
});
