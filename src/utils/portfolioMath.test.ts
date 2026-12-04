import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeVariance,
  evaluateStockStatus,
  formatCurrency,
  formatSignedCurrency,
  summarizePortfolio,
} from './portfolioMath';

test('computeVariance classifies over-budget, watch, and on-budget states accurately', () => {
  const over = computeVariance(100000, 108500);
  assert.equal(over.varianceAmount, 8500);
  assert.equal(over.variancePct, 8.5);
  assert.equal(over.status, 'Over Budget');

  const watch = computeVariance(200000, 205000);
  assert.equal(watch.variancePct, 2.5);
  assert.equal(watch.status, 'Watch');

  const under = computeVariance(150000, 142000);
  assert.equal(under.varianceAmount, -8000);
  assert.equal(under.status, 'On Budget');
});

test('evaluateStockStatus flags items strictly below threshold for scheduled reorder emails', () => {
  const low = evaluateStockStatus(18, 40);
  assert.equal(low.needsReorder, true);
  assert.equal(low.deficit, 22);
  assert.equal(low.label, 'Below Threshold');

  const ok = evaluateStockStatus(50, 40);
  assert.equal(ok.needsReorder, false);
  assert.equal(ok.label, 'Stocked');
});

test('currency formatters produce clean tabular US dollar strings', () => {
  assert.equal(formatCurrency(1250000), '$1,250,000');
  assert.equal(formatSignedCurrency(14200), '+$14,200');
  assert.equal(formatSignedCurrency(-8500), '-$8,500');
});

test('summarizePortfolio aggregates totals across projects', () => {
  const summary = summarizePortfolio([
    {
      id: 'p1',
      name: 'Build A',
      location: 'Houston, TX',
      phase: 'Framing',
      progressPct: 60,
      budgetTotal: 1000000,
      spentTotal: 1060000,
      overdueTasks: 2,
      lowStockItems: 1,
      manager: 'A. Chidolue',
      costLines: [],
    },
    {
      id: 'p2',
      name: 'Build B',
      location: 'Katy, TX',
      phase: 'MEP Rough-In',
      progressPct: 45,
      budgetTotal: 500000,
      spentTotal: 490000,
      overdueTasks: 1,
      lowStockItems: 2,
      manager: 'D. Okoro',
      costLines: [],
    },
  ]);

  assert.equal(summary.projectCount, 2);
  assert.equal(summary.totalBudget, 1500000);
  assert.equal(summary.totalSpent, 1550000);
  assert.equal(summary.totalOverdue, 3);
  assert.equal(summary.totalLowStock, 3);
  assert.equal(summary.variance.varianceAmount, 50000);
});
