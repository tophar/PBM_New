import { useEffect, useId, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from 'motion/react';
import { ChevronRight } from 'lucide-react';
import {
  SAMPLE_INVENTORY,
  SAMPLE_PROJECTS,
  SAMPLE_TASKS,
} from '../../data/pbmContent';
import {
  computeVariance,
  evaluateStockStatus,
  formatCurrency,
  formatSignedCurrency,
  summarizePortfolio,
} from '../../utils/portfolioMath';

type InspectorTab = 'costs' | 'tasks' | 'stock';

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;
const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 36,
  mass: 0.85,
};

/**
 * Interactive Portfolio Dashboard preview styled to the authentic PBM Figma app language.
 * Used on Platform overview, Business Intelligence module, and Product Tour Step 1.
 */
export function PortfolioDashboardPreview({
  compact = false,
}: {
  compact?: boolean;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const layoutGroupId = useId();
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    SAMPLE_PROJECTS[0].id
  );
  const [activeTab, setActiveTab] = useState<InspectorTab>('costs');
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);

  const isAutoCycling =
    !prefersReducedMotion && !isHovered && !isFocused && !hasUserInteracted;

  useEffect(() => {
    if (!isAutoCycling) return;
    const interval = window.setInterval(() => {
      setSelectedProjectId((current) => {
        const idx = SAMPLE_PROJECTS.findIndex((p) => p.id === current);
        const nextIdx = (idx + 1) % SAMPLE_PROJECTS.length;
        return SAMPLE_PROJECTS[nextIdx].id;
      });
    }, 6000);
    return () => window.clearInterval(interval);
  }, [isAutoCycling]);

  const summary = summarizePortfolio(SAMPLE_PROJECTS);
  const activeProject =
    SAMPLE_PROJECTS.find((p) => p.id === selectedProjectId) ?? SAMPLE_PROJECTS[0];
  const projectTasks = SAMPLE_TASKS.filter((t) => t.projectId === activeProject.id);
  const projectInventory = SAMPLE_INVENTORY.filter(
    (item) => item.projectName === activeProject.name
  );
  const overdueProjectTaskCount = projectTasks.filter(
    (t) => t.status === 'Overdue'
  ).length;
  const lowStockProjectCount = projectInventory.filter(
    (i) => evaluateStockStatus(i.onHand, i.threshold).needsReorder
  ).length;

  const handleSelectProject = (projectId: string) => {
    setHasUserInteracted(true);
    setSelectedProjectId(projectId);
  };

  const handleSelectTab = (tab: InspectorTab) => {
    setHasUserInteracted(true);
    setActiveTab(tab);
  };

  return (
    <LayoutGroup id={`portfolio-preview-${layoutGroupId}`}>
      <div
        data-testid="portfolio-dashboard-preview"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocused(false);
          }
        }}
        className="relative bg-[#F9FAFB] border border-[#E2E6EE] rounded-[20px] shadow-[0_4px_20px_rgba(16,24,40,0.06)] overflow-hidden"
      >
        {/* Crisp white PBM app header (no heavy dark navy banner) */}
        <div className="bg-white border-b border-[#E2E6EE] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-base sm:text-[18px] font-semibold tracking-tight text-[#1E1B39] font-display truncate">
              <span className="sm:hidden">Portfolio BI Dashboard</span>
              <span className="hidden sm:inline">
                Portfolio Business Intelligence
              </span>
            </div>
            <div className="text-xs text-[#96A0B6] truncate mt-0.5">
              Organization-scoped project progress, budget variance, and alerts
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-white border border-[#E2E6EE] text-[11px] font-medium text-[#40444C] shadow-[0_1px_2px_rgba(16,24,40,0.05)] font-mono tabular-nums">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#3BB774]"
              />
              <span className="hidden sm:inline">Refreshed Dec 1, 2026 · 06:00 CST</span>
              <span className="sm:hidden">Dec 1 · 06:00 CST</span>
            </span>
          </div>
        </div>

        <div className={compact ? 'p-3.5 sm:p-4 space-y-3.5' : 'p-4 sm:p-6 space-y-5'}>
          {/* 4 Signature PBM KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {/* KPI 1 */}
            <div className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] p-3.5 shadow-[0_2px_3px_rgba(0,0,0,0.08)] min-w-0">
              <div className="text-xs font-medium text-[#96A0B6] whitespace-nowrap">
                Portfolio Budget
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="text-lg sm:text-[20px] font-bold text-[#1E1B39] font-mono tabular-nums tracking-tight">
                  {formatCurrency(summary.totalBudget)}
                </span>
                <span className="text-xs font-semibold text-[#34A644] font-mono tabular-nums">
                  ({summary.projectCount} active)
                </span>
              </div>
              <div className="mt-2 text-[11px] truncate">
                <span className="text-[#A3A3A3]">Tracked: </span>
                <span className="font-medium text-[#626C83]">
                  {summary.projectCount} active builds
                </span>
              </div>
            </div>

            {/* KPI 2 */}
            <div className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] p-3.5 shadow-[0_2px_3px_rgba(0,0,0,0.08)] min-w-0">
              <div className="text-xs font-medium text-[#96A0B6] whitespace-nowrap">
                Spend vs. Budget
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="text-lg sm:text-[20px] font-bold text-[#1E1B39] font-mono tabular-nums tracking-tight">
                  {formatSignedCurrency(summary.variance.varianceAmount)}
                </span>
                <span className="text-xs font-semibold text-[#E89900] font-mono tabular-nums">
                  (
                  {summary.variance.variancePct > 0
                    ? `+${summary.variance.variancePct}%`
                    : `${summary.variance.variancePct}%`}
                  )
                </span>
              </div>
              <div className="mt-2 text-[11px] truncate">
                <span className="text-[#A3A3A3]">Status: </span>
                <span className="font-medium text-[#626C83]">
                  {summary.variance.status}
                </span>
              </div>
            </div>

            {/* KPI 3 */}
            <div className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] p-3.5 shadow-[0_2px_3px_rgba(0,0,0,0.08)] min-w-0">
              <div className="text-xs font-medium text-[#96A0B6] whitespace-nowrap">
                Overdue Tasks
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="text-lg sm:text-[20px] font-bold text-[#1E1B39] font-mono tabular-nums tracking-tight">
                  {summary.totalOverdue}
                </span>
                <span className="text-xs font-semibold text-[#EB5757]">
                  (Action needed)
                </span>
              </div>
              <div className="mt-2 text-[11px] text-[#A3A3A3] truncate">
                Assigned to site owners
              </div>
            </div>

            {/* KPI 4 */}
            <div className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] p-3.5 shadow-[0_2px_3px_rgba(0,0,0,0.08)] min-w-0">
              <div className="text-xs font-medium text-[#96A0B6] whitespace-nowrap">
                Below Threshold
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="text-lg sm:text-[20px] font-bold text-[#1E1B39] font-mono tabular-nums tracking-tight">
                  {summary.totalLowStock}
                </span>
                <span className="text-xs font-semibold text-[#1A47B8] font-mono">
                  (SKUs)
                </span>
              </div>
              <div className="mt-2 text-[11px] text-[#A3A3A3] truncate">
                Scheduled alerts active
              </div>
            </div>
          </div>

          {/* Project Allocation Panel */}
          <div className="bg-white border border-[#E2E6EE] rounded-[16px] p-4 sm:p-5 shadow-[0_2px_3px_rgba(0,0,0,0.04)]">
            <div className="pb-3 mb-3.5 border-b border-[#E2E6EE] flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm sm:text-base font-semibold text-[#1E1B39] font-display">
                  Active Project Allocation
                </div>
                <div className="text-xs text-[#96A0B6] mt-0.5">
                  Select a build to drill into cost variance, overdue tasks, or stock alerts
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-[8px] bg-[#E8F1FA] text-[#1A47B8] text-[11px] font-semibold">
                {SAMPLE_PROJECTS.length} Builds Tracked
              </span>
            </div>

            <div
              role="list"
              aria-label="Active construction projects"
              className="space-y-2.5"
            >
              {SAMPLE_PROJECTS.map((proj) => {
                const v = computeVariance(proj.budgetTotal, proj.spentTotal);
                const selected = proj.id === activeProject.id;

                const variancePillClass =
                  v.status === 'Over Budget'
                    ? 'bg-[#F9CBCB] text-[#EB5757]'
                    : v.status === 'Watch'
                    ? 'bg-[#FFE4B0] text-[#E89900]'
                    : 'bg-[#C4EED8] text-[#3BB774]';

                return (
                  <div key={proj.id} role="listitem" className="relative">
                    <button
                      type="button"
                      onClick={() => handleSelectProject(proj.id)}
                      aria-pressed={selected}
                      className={`relative w-full text-left bg-[#FEFEFE] border rounded-[10px] px-4 py-3.5 shadow-[0_2px_2px_rgba(0,0,0,0.02)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#229EFF] ${
                        selected
                          ? 'border-[#229EFF] bg-[#F8FBFF]'
                          : 'border-[#E2E6EE] hover:border-[#C7D2E5]'
                      }`}
                    >
                      {selected && (
                        <motion.div
                          layoutId="portfolio-active-project"
                          transition={
                            prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY
                          }
                          className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#229EFF] pointer-events-none"
                        />
                      )}

                      {/* Top Row */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2.5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-sm font-semibold text-[#1E1B39] truncate">
                              {proj.name}
                            </span>
                            <ChevronRight
                              className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                                selected
                                  ? 'text-[#229EFF] translate-x-0.5'
                                  : 'text-[#96A0B6]'
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <div className="text-[11px] mt-0.5 truncate">
                            <span className="text-[#A3A3A3]">Phase: </span>
                            <span className="font-medium text-[#40444C]">
                              {proj.phase}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[14px] bg-[#E8F1FA] text-[11px] text-[#4F4F4F] whitespace-nowrap">
                            <strong className="font-mono tabular-nums font-semibold text-[#1E1B39]">
                              {proj.progressPct}%
                            </strong>
                            <span>Complete</span>
                          </span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-[8px] font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap ${variancePillClass}`}
                          >
                            {formatSignedCurrency(v.varianceAmount)}
                          </span>
                        </div>
                      </div>

                      {/* Signature PBM inset-shadow progress track */}
                      <div className="h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${
                            v.status === 'On Budget'
                              ? 'bg-[#3BB774]'
                              : 'bg-[#229EFF]'
                          }`}
                          initial={
                            prefersReducedMotion
                              ? { width: `${proj.progressPct}%` }
                              : { width: 0 }
                          }
                          animate={{ width: `${proj.progressPct}%` }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.7,
                            ease: EASE_SMOOTH,
                          }}
                        />
                      </div>

                      {/* Bottom Row */}
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="truncate">
                          <span className="text-[#A3A3A3]">Site Location: </span>
                          <span className="font-semibold text-[#1E1B39]">
                            {proj.location}
                          </span>
                        </span>
                        <div className="flex items-center gap-3 shrink-0">
                          <span>
                            <span className="text-[#A3A3A3]">Budget: </span>
                            <span className="font-mono tabular-nums font-semibold text-[#1E1B39]">
                              {formatCurrency(proj.budgetTotal)}
                            </span>
                          </span>
                          <span>
                            <span className="text-[#A3A3A3]">Overdue: </span>
                            <span
                              className={`font-mono tabular-nums font-semibold ${
                                proj.overdueTasks > 0
                                  ? 'text-[#EB5757]'
                                  : 'text-[#1E1B39]'
                              }`}
                            >
                              {proj.overdueTasks}
                            </span>
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Authentic White Drill-Down Inspector Panel */}
          <div className="bg-white border border-[#E2E6EE] rounded-[16px] p-4 sm:p-5 shadow-[0_2px_3px_rgba(0,0,0,0.04)]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-[#E2E6EE]">
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-semibold text-[#1E1B39] font-display truncate">
                  {activeProject.name}
                </div>
                <div className="text-xs text-[#96A0B6] mt-0.5">
                  PM: <span className="text-[#40444C] font-medium">{activeProject.manager}</span> · Baseline{' '}
                  <span className="font-mono tabular-nums text-[#1E1B39] font-medium">
                    {formatCurrency(activeProject.budgetTotal)}
                  </span>
                </div>
              </div>

              {/* #F1F3F9 segmented control */}
              <div
                role="tablist"
                aria-label="Project drill-down views"
                className="inline-flex items-center p-1 bg-[#F1F3F9] border border-[#E2E6EE] rounded-[10px] gap-0.5 max-w-full overflow-x-auto"
              >
                {(
                  [
                    { id: 'costs', label: 'Cost Variance', shortLabel: 'Costs' },
                    {
                      id: 'tasks',
                      label: `Overdue Tasks (${overdueProjectTaskCount})`,
                      shortLabel: `Overdue (${overdueProjectTaskCount})`,
                    },
                    {
                      id: 'stock',
                      label: `Low Stock (${lowStockProjectCount})`,
                      shortLabel: `Stock (${lowStockProjectCount})`,
                    },
                  ] as const
                ).map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectTab(tab.id)}
                      className={`relative px-3 py-1 text-[11px] sm:text-xs font-medium rounded-[8px] transition-colors whitespace-nowrap focus-visible:outline-none ${
                        isActive
                          ? 'text-[#1E1B39]'
                          : 'text-[#626C83] hover:text-[#1E1B39]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="portfolio-tab-pill"
                          transition={
                            prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY
                          }
                          className="absolute inset-0 bg-white rounded-[8px] shadow-[0_1px_2px_rgba(16,24,40,0.08)]"
                        />
                      )}
                      <span className="relative z-10 sm:hidden">
                        {tab.shortLabel}
                      </span>
                      <span className="relative z-10 hidden sm:inline">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${activeProject.id}-${activeTab}`}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 5 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.18,
                  ease: EASE_SMOOTH,
                }}
              >
                {activeTab === 'costs' && (
                  <div className="border border-[#E2E6EE] rounded-[10px] overflow-hidden">
                    <div className="hidden sm:grid sm:grid-cols-12 gap-2 px-3.5 py-2 bg-[#F1F3F9] border-b border-[#E2E6EE] text-[11px] font-semibold text-[#626C83]">
                      <div className="col-span-6">BOQ Cost Code &amp; Detail</div>
                      <div className="col-span-3 text-right">Actual Spend</div>
                      <div className="col-span-3 text-right">Status</div>
                    </div>
                    <div className="divide-y divide-[#E2E6EE] bg-white">
                      {activeProject.costLines
                        .slice(0, compact ? 3 : 5)
                        .map((line, index) => {
                          const v = computeVariance(line.budget, line.actual);
                          const maxVal = Math.max(line.budget, line.actual, 1);
                          const baselinePct = (line.budget / maxVal) * 100;
                          const withinPct =
                            (Math.min(line.actual, line.budget) / maxVal) * 100;
                          const overrunPct =
                            line.actual > line.budget
                              ? ((line.actual - line.budget) / maxVal) * 100
                              : 0;

                          const statusPillClass =
                            v.status === 'Over Budget'
                              ? 'bg-[#F9CBCB] text-[#EB5757]'
                              : v.status === 'Watch'
                              ? 'bg-[#FFE4B0] text-[#E89900]'
                              : 'bg-[#C4EED8] text-[#3BB774]';

                          return (
                            <div key={line.id} className="px-3.5 py-3 text-xs space-y-2">
                              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                                <div className="sm:col-span-6 min-w-0">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className="font-mono text-[11px] font-medium text-[#1A47B8] shrink-0">
                                      {line.code}
                                    </span>
                                    <span className="font-semibold text-[#1E1B39] truncate">
                                      {line.category}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-[#A3A3A3] truncate mt-0.5">
                                    {line.note}
                                  </div>
                                </div>

                                <div className="sm:col-span-3 sm:text-right font-mono tabular-nums text-[#1E1B39] font-medium">
                                  <span className="sm:hidden text-[#A3A3A3] mr-1">
                                    Actual:
                                  </span>
                                  {formatCurrency(line.actual)}
                                </div>

                                <div className="sm:col-span-3 flex sm:justify-end">
                                  <span
                                    className={`inline-flex items-center px-2.5 py-0.5 rounded-[8px] font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap ${statusPillClass}`}
                                  >
                                    {formatSignedCurrency(v.varianceAmount)}
                                  </span>
                                </div>
                              </div>

                              <div className="relative h-[5px] rounded-full bg-[#D9D9D9] shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                                <motion.div
                                  className="absolute inset-y-0 left-0 bg-[#229EFF] rounded-l-full"
                                  initial={
                                    prefersReducedMotion
                                      ? { width: `${withinPct}%` }
                                      : { width: 0 }
                                  }
                                  animate={{ width: `${withinPct}%` }}
                                  transition={{
                                    duration: prefersReducedMotion ? 0 : 0.5,
                                    delay: index * 0.04,
                                    ease: EASE_SMOOTH,
                                  }}
                                />
                                {overrunPct > 0 && (
                                  <motion.div
                                    className={`absolute inset-y-0 rounded-r-full ${
                                      v.status === 'Over Budget'
                                        ? 'bg-[#EB5757]'
                                        : 'bg-[#E89900]'
                                    }`}
                                    style={{ left: `${baselinePct}%` }}
                                    initial={
                                      prefersReducedMotion
                                        ? { width: `${overrunPct}%` }
                                        : { width: 0 }
                                    }
                                    animate={{ width: `${overrunPct}%` }}
                                    transition={{
                                      duration: prefersReducedMotion ? 0 : 0.4,
                                      delay: 0.16 + index * 0.04,
                                      ease: EASE_SMOOTH,
                                    }}
                                  />
                                )}
                                <div
                                  aria-hidden="true"
                                  className="absolute inset-y-0 w-[1.5px] bg-[#1E1B39]/70"
                                  style={{ left: `calc(${baselinePct}% - 0.75px)` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                )}

                {activeTab === 'tasks' && (
                  <div className="border border-[#E2E6EE] rounded-[10px] divide-y divide-[#E2E6EE] bg-white overflow-hidden">
                    {projectTasks.map((task, index) => {
                      const isOverdue = task.daysOverdue > 0;
                      const slipFillPct = isOverdue
                        ? Math.min(35 + task.daysOverdue * 9, 100)
                        : 65;

                      return (
                        <div key={task.id} className="px-4 py-3 text-xs space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span
                                aria-hidden="true"
                                className={`mt-1 w-2.5 h-2.5 rounded-full shrink-0 ${
                                  isOverdue ? 'bg-[#EB5757]' : 'bg-[#3BB774]'
                                }`}
                              />
                              <div className="min-w-0">
                                <div className="font-semibold text-[#1E1B39] truncate">
                                  {task.title}
                                </div>
                                <div className="text-[11px] text-[#A3A3A3] truncate mt-0.5">
                                  {task.milestone} · Owner:{' '}
                                  <span className="text-[#40444C] font-medium">
                                    {task.owner}
                                  </span>{' '}
                                  ({task.ownerRole})
                                </div>
                              </div>
                            </div>

                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-[8px] font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap shrink-0 self-start ${
                                isOverdue
                                  ? 'bg-[#FFE4B0] text-[#E89900]'
                                  : 'bg-[#C4EED8] text-[#3BB774]'
                              }`}
                            >
                              {isOverdue
                                ? `${task.daysOverdue}d overdue · ${task.dueDate}`
                                : `On track · ${task.dueDate}`}
                            </span>
                          </div>

                          <div className="pl-5">
                            <div className="h-[5px] rounded-full bg-[#D9D9D9] shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                              <motion.div
                                className={`h-full rounded-full ${
                                  isOverdue ? 'bg-[#EB5757]' : 'bg-[#3BB774]'
                                }`}
                                initial={
                                  prefersReducedMotion
                                    ? { width: `${slipFillPct}%` }
                                    : { width: 0 }
                                }
                                animate={{ width: `${slipFillPct}%` }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.45,
                                  delay: index * 0.05,
                                  ease: EASE_SMOOTH,
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeTab === 'stock' && (
                  <div className="space-y-2.5">
                    {projectInventory.map((item, index) => {
                      const status = evaluateStockStatus(
                        item.onHand,
                        item.threshold
                      );
                      const maxScale = Math.max(
                        item.threshold * 1.4,
                        item.onHand,
                        1
                      );
                      const fillPct = Math.min(
                        (item.onHand / maxScale) * 100,
                        100
                      );
                      const thresholdMarkerPct = Math.min(
                        (item.threshold / maxScale) * 100,
                        96
                      );

                      return (
                        <div
                          key={item.id}
                          className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] px-4 py-3 text-xs space-y-2 shadow-[0_2px_2px_rgba(0,0,0,0.02)]"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1E1B39] truncate">
                                {item.material}
                              </div>
                              <div className="text-[11px] text-[#A3A3A3] truncate mt-0.5">
                                SKU: <span className="font-mono text-[#40444C]">{item.sku}</span> · Owner:{' '}
                                <span className="text-[#1E1B39] font-medium">
                                  {item.assignedOwner}
                                </span>
                              </div>
                            </div>

                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-[14px] font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap shrink-0 self-start sm:self-center ${
                                status.needsReorder
                                  ? 'bg-[#F9CBCB] text-[#EB5757]'
                                  : 'bg-[#C4EED8] text-[#3BB774]'
                              }`}
                            >
                              {item.onHand} / {item.threshold} {item.unit} · {status.label}
                            </span>
                          </div>

                          <div className="relative h-[6px] rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-visible">
                            <div className="absolute inset-0 rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full rounded-full ${
                                  status.needsReorder
                                    ? 'bg-[#EB5757]'
                                    : 'bg-[#229EFF]'
                                }`}
                                initial={
                                  prefersReducedMotion
                                    ? { width: `${fillPct}%` }
                                    : { width: 0 }
                                }
                                animate={{ width: `${fillPct}%` }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.5,
                                  delay: index * 0.05,
                                  ease: EASE_SMOOTH,
                                }}
                              />
                            </div>
                            <div
                              aria-hidden="true"
                              title={`Reorder threshold: ${item.threshold} ${item.unit}`}
                              className="absolute -top-1 -bottom-1 border-l-[1.5px] border-dashed border-[#1E1B39]"
                              style={{ left: `${thresholdMarkerPct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </LayoutGroup>
  );
}
