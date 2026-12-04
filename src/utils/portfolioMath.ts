export interface CostLineItem {
  id: string;
  code: string;
  category: string;
  budget: number;
  actual: number;
  owner: string;
  note: string;
}

export interface ProjectRecord {
  id: string;
  name: string;
  location: string;
  phase: string;
  progressPct: number;
  budgetTotal: number;
  spentTotal: number;
  overdueTasks: number;
  lowStockItems: number;
  manager: string;
  costLines: CostLineItem[];
}

export interface ScheduleTask {
  id: string;
  projectId: string;
  projectName: string;
  milestone: string;
  title: string;
  owner: string;
  ownerRole: string;
  dueDate: string;
  daysOverdue: number;
  status: 'Overdue' | 'In Progress' | 'Completed';
}

export interface InventoryItem {
  id: string;
  sku: string;
  material: string;
  projectName: string;
  onHand: number;
  threshold: number;
  unit: string;
  assignedOwner: string;
  ownerEmail: string;
  lastRefreshed: string;
}

export interface VarianceMetrics {
  varianceAmount: number;
  variancePct: number;
  status: 'Over Budget' | 'Watch' | 'On Budget';
}

export function computeVariance(budget: number, actual: number): VarianceMetrics {
  const varianceAmount = actual - budget;
  const variancePct = budget > 0 ? Math.round((varianceAmount / budget) * 1000) / 10 : 0;

  let status: VarianceMetrics['status'] = 'On Budget';
  if (variancePct >= 5) {
    status = 'Over Budget';
  } else if (variancePct > 0) {
    status = 'Watch';
  }

  return {
    varianceAmount,
    variancePct,
    status,
  };
}

export function evaluateStockStatus(onHand: number, threshold: number): {
  needsReorder: boolean;
  deficit: number;
  label: 'Below Threshold' | 'At Threshold' | 'Stocked';
} {
  if (onHand < threshold) {
    return {
      needsReorder: true,
      deficit: threshold - onHand,
      label: 'Below Threshold',
    };
  }
  if (onHand === threshold) {
    return {
      needsReorder: false,
      deficit: 0,
      label: 'At Threshold',
    };
  }
  return {
    needsReorder: false,
    deficit: 0,
    label: 'Stocked',
  };
}

export function formatCurrency(value: number): string {
  const abs = Math.abs(value);
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(abs);
  return value < 0 ? `-${formatted}` : formatted;
}

export function formatSignedCurrency(value: number): string {
  if (value === 0) return '$0';
  const sign = value > 0 ? '+' : '-';
  return `${sign}${formatCurrency(Math.abs(value))}`;
}

export function summarizePortfolio(projects: ProjectRecord[]) {
  const totalBudget = projects.reduce((acc, p) => acc + p.budgetTotal, 0);
  const totalSpent = projects.reduce((acc, p) => acc + p.spentTotal, 0);
  const totalOverdue = projects.reduce((acc, p) => acc + p.overdueTasks, 0);
  const totalLowStock = projects.reduce((acc, p) => acc + p.lowStockItems, 0);
  const variance = computeVariance(totalBudget, totalSpent);

  return {
    projectCount: projects.length,
    totalBudget,
    totalSpent,
    totalOverdue,
    totalLowStock,
    variance,
  };
}
