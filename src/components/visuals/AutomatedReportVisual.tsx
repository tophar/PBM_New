import { useId, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Clock } from 'lucide-react';
import { SAMPLE_INVENTORY, SAMPLE_PROJECTS } from '../../data/pbmContent';
import {
  evaluateStockStatus,
  formatCurrency,
  formatSignedCurrency,
  summarizePortfolio,
} from '../../utils/portfolioMath';

type ReportPackKey = 'expenditure' | 'progress' | 'inventory';

const REPORT_META: Record<
  ReportPackKey,
  {
    tabLabel: string;
    title: string;
    audience: string;
    cadence: string;
  }
> = {
  expenditure: {
    tabLabel: 'Expenditure Pack',
    title: 'Weekly Budget vs. Expenditure Summary',
    audience: 'Finance, Quantity Surveying & Executive Sponsors',
    cadence: 'Fridays · 16:00 CST',
  },
  progress: {
    tabLabel: 'Progress Update',
    title: 'Weekly Site Progress & Milestone Digest',
    audience: 'Real Estate Developers, Project Managers & Site Leads',
    cadence: 'Mondays · 07:30 CST',
  },
  inventory: {
    tabLabel: 'Inventory Summary',
    title: 'Scheduled Material Balance & Reorder Log',
    audience: 'Site Superintendents & Material Procurement Owners',
    cadence: 'Daily Refresh · 06:00 CST',
  },
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive Stakeholder Report Dispatch Deck (Automated Reporting module).
 * Styled to match the PBM Figma App design language.
 */
export function AutomatedReportVisual() {
  const layoutGroupId = useId();
  const prefersReducedMotion = useReducedMotion();
  const [reportType, setReportType] = useState<ReportPackKey>('expenditure');

  const summary = summarizePortfolio(SAMPLE_PROJECTS);
  const lowStockRows = SAMPLE_INVENTORY.filter(
    (item) => evaluateStockStatus(item.onHand, item.threshold).needsReorder
  ).slice(0, 3);

  const meta = REPORT_META[reportType];

  // Expenditure stacked SVG proportions
  const chartScaleMax = Math.max(summary.totalBudget, summary.totalSpent) * 1.06;
  const budgetMarkX = (summary.totalBudget / chartScaleMax) * 100;
  const projectSpendSegments = SAMPLE_PROJECTS.map((p, idx) => ({
    id: p.id,
    name: p.name.split(' ')[0],
    spent: p.spentTotal,
    pctWidth: (p.spentTotal / chartScaleMax) * 100,
    fill: idx === 0 ? '#1A47B8' : idx === 1 ? '#229EFF' : '#626C83',
  }));
  const overageWidthPct = Math.max(
    0,
    ((summary.totalSpent - summary.totalBudget) / chartScaleMax) * 100
  );

  let runningX = 0;
  const positionedSegments = projectSpendSegments.map((seg) => {
    const startX = runningX;
    runningX += seg.pctWidth;
    return { ...seg, startX };
  });

  const spendUtilizationPct = Math.round((summary.totalSpent / summary.totalBudget) * 1000) / 10;

  return (
    <LayoutGroup id={layoutGroupId}>
      <div className="bg-white border border-[#E2E6EE] rounded-[20px] shadow-[0_4px_20px_rgba(16,24,40,0.06)] overflow-hidden">
        {/* Clean PBM App panel header + #F1F3F9 segmented pack switcher */}
        <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#E2E6EE] flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#1E1B39] tracking-tight">
              Automated Stakeholder Reports
            </h3>
            <p className="text-xs text-[#96A0B6] inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#96A0B6] shrink-0" aria-hidden="true" />
              <span>Scheduled delivery configured during onboarding</span>
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select stakeholder report pack"
            className="inline-flex flex-wrap items-center p-1 bg-[#F1F3F9] border border-[#E2E6EE] rounded-[10px] gap-0.5"
          >
            {(['expenditure', 'progress', 'inventory'] as const).map((key) => {
              const active = reportType === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setReportType(key)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-[8px] transition-colors cursor-pointer ${
                    active ? 'text-[#1E1B39]' : 'text-[#626C83] hover:text-[#1E1B39]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="report-pack-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 bg-white rounded-[8px] shadow-[0_1px_2px_rgba(16,24,40,0.06)]"
                    />
                  )}
                  <span className="relative z-10">{REPORT_META[key].tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cool #F9FAFB inner report canvas */}
        <div className="p-4 sm:p-5 bg-[#F9FAFB]">
          <AnimatePresence mode="wait">
            <motion.div
              key={reportType}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="space-y-4"
            >
              {/* Report pack title bar */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <div className="text-[15px] font-semibold text-[#1E1B39] tracking-tight">
                    {meta.title}
                  </div>
                  <div className="text-xs text-[#A3A3A3]">
                    Audience: <span className="text-[#40444C] font-medium">{meta.audience}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-[8px] bg-[#E8F1FA] text-[#1A47B8] text-[11px] font-medium font-mono tabular-nums">
                    {meta.cadence}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-[#96A0B6]">Dec 1, 2026</span>
                </div>
              </div>

              {/* Pack 1: Expenditure Pack */}
              {reportType === 'expenditure' && (
                <div className="space-y-4">
                  {/* Signature PBM KPI Tiles */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] p-3.5 shadow-[0_2px_3px_rgba(0,0,0,0.06)] space-y-1.5">
                      <div className="text-xs font-semibold text-[#96A0B6]">Approved Budget</div>
                      <div className="flex items-baseline gap-2 font-mono tabular-nums">
                        <span className="text-lg sm:text-xl font-bold text-[#1E1B39]">
                          {formatCurrency(summary.totalBudget)}
                        </span>
                        <span className="text-xs font-semibold text-[#34A644]">
                          ({summary.projectCount} builds)
                        </span>
                      </div>
                      <div className="text-[11px] text-[#A3A3A3]">
                        Structure: <span className="text-[#626C83] font-medium">BOQ Aligned</span>
                      </div>
                    </div>

                    <div className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] p-3.5 shadow-[0_2px_3px_rgba(0,0,0,0.06)] space-y-1.5">
                      <div className="text-xs font-semibold text-[#96A0B6]">Recorded Spend</div>
                      <div className="flex items-baseline gap-2 font-mono tabular-nums">
                        <span className="text-lg sm:text-xl font-bold text-[#1E1B39]">
                          {formatCurrency(summary.totalSpent)}
                        </span>
                        <span className="text-xs font-semibold text-[#E89900]">
                          ({spendUtilizationPct}%)
                        </span>
                      </div>
                      <div className="text-[11px] text-[#A3A3A3]">
                        Synced: <span className="text-[#626C83] font-medium">Dec 1, 2026</span>
                      </div>
                    </div>

                    <div className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] p-3.5 shadow-[0_2px_3px_rgba(0,0,0,0.06)] space-y-1.5">
                      <div className="text-xs font-semibold text-[#96A0B6]">Net Variance</div>
                      <div className="flex items-baseline gap-2 font-mono tabular-nums">
                        <span className="text-lg sm:text-xl font-bold text-[#1E1B39]">
                          {formatSignedCurrency(summary.variance.varianceAmount)}
                        </span>
                        <span className="text-xs font-semibold text-[#EB5757]">
                          (+{summary.variance.variancePct}%)
                        </span>
                      </div>
                      <div className="text-[11px] text-[#A3A3A3]">
                        Status: <span className="text-[#E89900] font-medium">Watch Threshold</span>
                      </div>
                    </div>
                  </div>

                  {/* White SVG composition card */}
                  <div className="bg-white border border-[#E2E6EE] rounded-[12px] p-4 shadow-[0_2px_2px_rgba(0,0,0,0.02)] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#1E1B39]">
                        Portfolio Spend Composition vs. Approved Baseline
                      </span>
                      <span className="px-2 py-0.5 rounded-[8px] bg-[#FFE4B0] text-[#E89900] text-[11px] font-medium font-mono tabular-nums">
                        +{summary.variance.variancePct}% Drift
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 400 42"
                      className="w-full h-10 overflow-visible"
                      role="img"
                      aria-label="Portfolio spend bar showing recorded spend slightly exceeding approved budget baseline by 2 percent"
                    >
                      <rect x="0" y="10" width="400" height="12" rx="6" fill="#D9D9D9" />

                      {positionedSegments.map((seg, idx) => (
                        <motion.rect
                          key={seg.id}
                          x={(seg.startX / 100) * 400}
                          y="10"
                          height="12"
                          rx={idx === 0 ? 6 : 0}
                          fill={seg.fill}
                          initial={
                            prefersReducedMotion
                              ? { width: Math.max(0, (seg.pctWidth / 100) * 400 - 1.5) }
                              : { width: 0 }
                          }
                          animate={{ width: Math.max(0, (seg.pctWidth / 100) * 400 - 1.5) }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.5,
                            delay: prefersReducedMotion ? 0 : idx * 0.07,
                            ease: EASE_OUT,
                          }}
                        />
                      ))}

                      {overageWidthPct > 0 && (
                        <motion.rect
                          x={(budgetMarkX / 100) * 400}
                          y="10"
                          height="12"
                          rx="3"
                          fill="#EB5757"
                          initial={
                            prefersReducedMotion
                              ? { width: (overageWidthPct / 100) * 400 }
                              : { width: 0 }
                          }
                          animate={{ width: (overageWidthPct / 100) * 400 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.4,
                            delay: prefersReducedMotion ? 0 : 0.24,
                            ease: EASE_OUT,
                          }}
                        />
                      )}

                      <line
                        x1={(budgetMarkX / 100) * 400}
                        y1="4"
                        x2={(budgetMarkX / 100) * 400}
                        y2="29"
                        stroke="#1E1B39"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />
                      <text
                        x={Math.min(352, (budgetMarkX / 100) * 400 - 4)}
                        y="39"
                        textAnchor="end"
                        className="fill-[#626C83] text-[9px] font-mono"
                      >
                        Budget Baseline ({formatCurrency(summary.totalBudget)})
                      </text>
                    </svg>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#626C83]">
                      {projectSpendSegments.map((seg) => (
                        <span key={seg.id} className="inline-flex items-center gap-1.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: seg.fill }}
                            aria-hidden="true"
                          />
                          {seg.name} (${(seg.spent / 1_000_000).toFixed(2)}M)
                        </span>
                      ))}
                      <span className="inline-flex items-center gap-1.5 text-[#EB5757] font-medium">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#EB5757]" aria-hidden="true" />
                        Overrun Slice
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Pack 2: Progress Update */}
              {reportType === 'progress' && (
                <div className="bg-white border border-[#E2E6EE] rounded-[12px] overflow-hidden shadow-[0_2px_2px_rgba(0,0,0,0.02)]">
                  {/* Cool #F1F3F9 sub-header bar */}
                  <div className="px-4 py-2.5 bg-[#F1F3F9] border-b border-[#E2E6EE] grid grid-cols-12 gap-2 text-[11px] font-semibold text-[#626C83]">
                    <div className="col-span-6 sm:col-span-5">Project &amp; Active Phase</div>
                    <div className="hidden sm:block sm:col-span-4">Completion Progress</div>
                    <div className="col-span-6 sm:col-span-3 text-right">Status</div>
                  </div>

                  <div className="divide-y divide-[#E2E6EE]">
                    {SAMPLE_PROJECTS.map((project, idx) => {
                      const hasFlag = project.id === 'prj-cypress';
                      return (
                        <div
                          key={project.id}
                          className="px-4 py-3.5 grid grid-cols-12 items-center gap-y-2.5 gap-x-3"
                        >
                          <div className="col-span-7 sm:col-span-5 min-w-0">
                            <div className="text-[13px] font-semibold text-[#1E1B39] truncate">
                              {project.name}
                            </div>
                            <div className="text-[11px] text-[#A3A3A3] truncate">
                              Phase:{' '}
                              <span className="text-[#40444C] font-medium">{project.phase}</span> ·{' '}
                              {project.manager}
                            </div>
                          </div>

                          <div className="col-span-12 sm:col-span-4 order-3 sm:order-2 flex items-center gap-2.5">
                            <div className="flex-1 h-[6px] rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                              <motion.div
                                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.55,
                                  delay: prefersReducedMotion ? 0 : idx * 0.07,
                                  ease: EASE_OUT,
                                }}
                                style={{
                                  width: `${project.progressPct}%`,
                                  transformOrigin: 'left center',
                                }}
                                className={`h-full rounded-full ${
                                  hasFlag ? 'bg-[#E89900]' : 'bg-[#229EFF]'
                                }`}
                              />
                            </div>
                            <span className="font-mono tabular-nums text-xs font-semibold text-[#1E1B39] w-9 text-right shrink-0">
                              {project.progressPct}%
                            </span>
                          </div>

                          <div className="col-span-5 sm:col-span-3 order-2 sm:order-3 text-right">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-[8px] text-[11px] font-medium ${
                                hasFlag
                                  ? 'bg-[#FFE4B0] text-[#E89900]'
                                  : 'bg-[#C4EED8] text-[#3BB774]'
                              }`}
                            >
                              {hasFlag ? `${project.overdueTasks} Overdue` : 'On Track'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Pack 3: Inventory Summary */}
              {reportType === 'inventory' && (
                <div className="space-y-2.5">
                  {lowStockRows.map((item, idx) => {
                    const maxScale = item.threshold / 0.72;
                    const onHandPct = Math.max(8, Math.min(70, (item.onHand / maxScale) * 100));
                    const thresholdPct = 72;

                    return (
                      <div
                        key={item.id}
                        className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] px-4 py-3.5 shadow-[0_2px_2px_rgba(0,0,0,0.02)] space-y-2.5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[13px] font-semibold text-[#1E1B39]">
                              {item.material}
                            </div>
                            <div className="text-[11px] text-[#A3A3A3]">
                              SKU: <span className="font-mono text-[#40444C]">{item.sku}</span> ·
                              Threshold:{' '}
                              <span className="font-mono text-[#1E1B39] font-semibold">
                                {item.threshold} {item.unit}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="px-2.5 py-0.5 rounded-[8px] bg-[#F9CBCB] text-[#EB5757] text-[11px] font-semibold font-mono tabular-nums">
                              {item.onHand} / {item.threshold} {item.unit}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-[8px] bg-[#C4EED8] text-[#3BB774] text-[11px] font-medium">
                              Alert Sent
                            </span>
                          </div>
                        </div>

                        {/* PBM inset threshold gauge */}
                        <div className="relative h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                          <div
                            className="absolute top-0 bottom-0 bg-[#F9CBCB]/80"
                            style={{
                              left: `${onHandPct}%`,
                              width: `${Math.max(0, thresholdPct - onHandPct)}%`,
                            }}
                            aria-hidden="true"
                          />
                          <motion.div
                            initial={prefersReducedMotion ? false : { scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.52,
                              delay: prefersReducedMotion ? 0 : idx * 0.07,
                              ease: EASE_OUT,
                            }}
                            style={{
                              width: `${onHandPct}%`,
                              transformOrigin: 'left center',
                            }}
                            className="relative h-full rounded-l-full bg-[#229EFF]"
                          />
                          <div
                            className="absolute top-0 bottom-0 border-l-[1.5px] border-dashed border-[#EB5757] z-10"
                            style={{ left: `${thresholdPct}%` }}
                            aria-hidden="true"
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="text-[#A3A3A3]">
                            Site Location:{' '}
                            <span className="text-[#1E1B39] font-semibold">{item.projectName}</span>
                          </span>
                          <span className="text-[#A3A3A3]">
                            Owner:{' '}
                            <span className="text-[#1E1B39] font-semibold">
                              {item.assignedOwner}
                            </span>
                          </span>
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
    </LayoutGroup>
  );
}
