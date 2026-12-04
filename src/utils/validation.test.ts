import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateDemoForm,
  validateContactForm,
  buildSafeAnalyticsEvent,
} from './validation';

test('validateDemoForm rejects empty required fields', () => {
  const result = validateDemoForm({
    name: '',
    email: '',
    company: '',
    role: '',
    priorities: '',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.company);
  assert.ok(result.errors.role);
});

test('validateDemoForm accepts complete valid input with optional priorities omitted', () => {
  const result = validateDemoForm({
    name: 'Jordan Mensah',
    email: 'jordan@horizonbuilds.com',
    company: 'Horizon Custom Homes',
    role: 'Real Estate Developer',
    priorities: '',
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
    step: 2,
  });

  assert.equal(evt.event, 'demo_submit_success');
  assert.equal(evt.metadata?.source, 'hero_cta');
  assert.equal(evt.metadata?.step, 2);
  assert.equal(evt.metadata?.email, undefined);
  assert.equal(evt.metadata?.name, undefined);
  assert.equal(evt.metadata?.company, undefined);
});
