import { useId, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from 'motion/react';
import { Mail } from 'lucide-react';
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
} from '../../utils/portfolioMath';

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;
const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 34,
  mass: 0.85,
};

function getInitials(name: string): string {
  return name
    .replace(/\./g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Floating Hero Vignette 1: Authentic PBM BOQ Allocation & Cost Drift Card
 */
export function HeroBudgetVignette({ className = '' }: { className?: string }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const line = SAMPLE_PROJECTS[0].costLines[1]; // Structural Steel & Framing
  const variance = computeVariance(line.budget, line.actual);
  const maxVal = Math.max(line.budget, line.actual, 1);
  const baselinePct = (line.budget / maxVal) * 100;
  const overrunPct = ((line.actual - line.budget) / maxVal) * 100;

  return (
    <div
      className={`bg-white/95 backdrop-blur-md border border-[#E2E6EE] rounded-[12px] px-4 py-3.5 shadow-[0_6px_20px_rgba(30,27,57,0.10)] ${className}`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0">
          <div className="text-xs font-semibold text-[#1E1B39] truncate font-display">
            Structural Steel
          </div>
          <div className="mt-0.5 text-[11px] truncate">
            <span className="text-[#A3A3A3]">Budget: </span>
            <span className="font-mono tabular-nums font-medium text-[#1E1B39]">
              {formatCurrency(line.budget)}
            </span>
          </div>
        </div>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-[14px] bg-[#F9CBCB] text-[#EB5757] text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap shrink-0">
          {formatSignedCurrency(variance.varianceAmount)}
        </span>
      </div>

      {/* Signature PBM inset-track progress bar */}
      <div className="mt-2.5 relative h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-[#229EFF] rounded-l-full"
          initial={
            prefersReducedMotion
              ? { width: `${baselinePct}%` }
              : { width: 0 }
          }
          animate={{ width: `${baselinePct}%` }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.75,
            ease: EASE_SMOOTH,
          }}
        />
        <motion.div
          className="absolute inset-y-0 bg-[#EB5757] rounded-r-full"
          style={{ left: `${baselinePct}%` }}
          initial={
            prefersReducedMotion
              ? { width: `${overrunPct}%` }
              : { width: 0 }
          }
          animate={{ width: `${overrunPct}%` }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            delay: 0.22,
            ease: EASE_SMOOTH,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-[1.5px] bg-white"
          style={{ left: `calc(${baselinePct}% - 0.75px)` }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
        <span className="truncate">
          <span className="text-[#A3A3A3]">Code: </span>
          <span className="font-mono font-semibold text-[#1E1B39]">
            {line.code}
          </span>
        </span>
        <span className="font-mono tabular-nums shrink-0">
          <span className="text-[#A3A3A3]">Drift: </span>
          <span className="font-semibold text-[#EB5757]">
            +{variance.variancePct}%
          </span>
        </span>
      </div>
    </div>
  );
}

/**
 * Floating Hero Vignette 2: Authentic PBM Activity-Feed Task Alert Card
 */
export function HeroTaskVignette({ className = '' }: { className?: string }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const task = SAMPLE_TASKS[0]; // Envelope & Glazing Sign-Off · Kevin Tran

  return (
    <div
      className={`bg-white/95 backdrop-blur-md border border-[#E2E6EE] rounded-[12px] px-4 py-3.5 shadow-[0_6px_20px_rgba(30,27,57,0.10)] ${className}`}
    >
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            {!prefersReducedMotion && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EB5757] opacity-45" />
            )}
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#EB5757]" />
          </span>
          <span className="text-xs font-semibold text-[#1E1B39] truncate font-display">
            Glazing Sign-Off
          </span>
        </div>
        <span className="inline-flex items-center px-2 py-0.5 rounded-[8px] bg-[#FFE4B0] text-[#E89900] text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap shrink-0">
          {task.daysOverdue}d overdue
        </span>
      </div>

      <div className="mt-1 pl-[18px] text-[11px] text-[#A3A3A3] truncate">
        Balcony glass balustrade shop drawings
      </div>

      <div className="mt-2.5 pt-2 border-t border-[#E2E6EE] flex items-center justify-between gap-2 text-[11px]">
        <span className="truncate">
          <span className="text-[#A3A3A3]">Owner: </span>
          <span className="font-semibold text-[#1E1B39]">{task.owner}</span>
        </span>
        <span className="font-mono tabular-nums text-[#A3A3A3] shrink-0">
          Due {task.dueDate.replace(', 2026', '')}
        </span>
      </div>
    </div>
  );
}

/**
 * Floating Hero Vignette 3: Authentic PBM Material Allocation Threshold Card
 */
export function HeroStockVignette({ className = '' }: { className?: string }) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const item = SAMPLE_INVENTORY[0]; // 3/4" Subfloor Sheathing · 18 / 45 sheets
  const maxScale = Math.max(item.threshold * 1.35, item.onHand, 1);
  const fillPct = Math.min((item.onHand / maxScale) * 100, 100);
  const thresholdPct = Math.min((item.threshold / maxScale) * 100, 94);

  return (
    <div
      className={`bg-white/95 backdrop-blur-md border border-[#E2E6EE] rounded-[12px] px-4 py-3.5 shadow-[0_6px_20px_rgba(30,27,57,0.10)] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#1E1B39] truncate font-display">
          3/4&quot; Subfloor Sheathing
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[14px] bg-[#E8F1FA] text-[11px] font-mono tabular-nums text-[#4F4F4F] whitespace-nowrap shrink-0">
          <strong className="text-[#1E1B39] font-semibold">{item.onHand}</strong>
          <span>/ {item.threshold}</span>
        </span>
      </div>

      {/* Signature PBM inset-track level bar with dashed threshold mark */}
      <div className="mt-2.5 relative h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-visible">
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-[#229EFF]"
            initial={
              prefersReducedMotion
                ? { width: `${fillPct}%` }
                : { width: 0 }
            }
            animate={{ width: `${fillPct}%` }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              delay: 0.1,
              ease: EASE_SMOOTH,
            }}
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute -top-1 -bottom-1 border-l-[1.5px] border-dashed border-[#EB5757]"
          style={{ left: `${thresholdPct}%` }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
        <span className="truncate">
          <span className="text-[#A3A3A3]">Owner: </span>
          <span className="font-semibold text-[#1E1B39]">
            {item.assignedOwner}
          </span>
        </span>
        <span className="inline-flex items-center px-2 py-0.5 rounded-[8px] bg-[#F9CBCB] text-[#EB5757] text-[10px] font-medium shrink-0">
          Alert queued
        </span>
      </div>
    </div>
  );
}

/**
 * Radial SVG burn-ratio dial harmonized to PBM Figma app colors
 */
function StageBurnDial({
  burnPct,
  status,
  reducedMotion,
}: {
  burnPct: number;
  status: 'Over Budget' | 'Watch' | 'On Budget';
  reducedMotion: boolean;
}) {
  const arcFraction = Math.min(Math.max(burnPct / 125, 0.08), 1);
  const strokeColor =
    status === 'Over Budget'
      ? '#EB5757'
      : status === 'Watch'
      ? '#E89900'
      : '#3BB774';

  const baselineAngleRad = (1 - 0.8) * Math.PI;
  const cx = 64;
  const cy = 60;
  const tickX1 = cx + 40 * Math.cos(baselineAngleRad);
  const tickY1 = cy - 40 * Math.sin(baselineAngleRad);
  const tickX2 = cx + 52 * Math.cos(baselineAngleRad);
  const tickY2 = cy - 52 * Math.sin(baselineAngleRad);

  return (
    <div className="flex flex-col items-center justify-center shrink-0">
      <svg
        viewBox="0 0 128 68"
        fill="none"
        aria-hidden="true"
        className="w-28 h-[60px]"
      >
        <path
          d="M 18 60 A 46 46 0 0 1 110 60"
          stroke="#D9D9D9"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <motion.path
          d="M 18 60 A 46 46 0 0 1 110 60"
          stroke={strokeColor}
          strokeWidth="7.5"
          strokeLinecap="round"
          initial={reducedMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: arcFraction }}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
            ease: EASE_SMOOTH,
          }}
        />
        <line
          x1={tickX1}
          y1={tickY1}
          x2={tickX2}
          y2={tickY2}
          stroke="#1E1B39"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <text
          x="64"
          y="55"
          textAnchor="middle"
          className="fill-[#1E1B39] font-mono text-[16px] font-bold"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {burnPct.toFixed(1)}%
        </text>
      </svg>
      <div className="mt-1 text-[11px] text-[#96A0B6]">of BOQ baseline</div>
    </div>
  );
}

/**
 * Authentic PBM App Panel for Homepage Section 2 ("Three Decisions").
 * Smoothly morphs between Cost Variance (0), Overdue Work (1), and Stock Reorder (2).
 */
export function DecisionStageVisual({
  activeIndex,
}: {
  activeIndex: 0 | 1 | 2;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const layoutGroupId = useId();

  const project = SAMPLE_PROJECTS[0];
  const featuredCostLines = [
    project.costLines[1], // BOQ-05 Structural Steel (+14.5% Over Budget)
    project.costLines[2], // BOQ-08 Architectural Glazing (+8.6% Over Budget)
    project.costLines[0], // BOQ-03 Concrete & Foundation (-1.3% On Budget)
  ];
  const [selectedCostId, setSelectedCostId] = useState(featuredCostLines[0].id);
  const activeCostLine =
    featuredCostLines.find((l) => l.id === selectedCostId) ??
    featuredCostLines[0];
  const activeCostVariance = computeVariance(
    activeCostLine.budget,
    activeCostLine.actual
  );
  const activeBurnPct =
    activeCostLine.budget > 0
      ? (activeCostLine.actual / activeCostLine.budget) * 100
      : 0;
  const maxCostVal = Math.max(
    ...featuredCostLines.map((l) => Math.max(l.budget, l.actual)),
    1
  );

  const overdueTasks = SAMPLE_TASKS.filter((t) => t.status === 'Overdue').slice(
    0,
    3
  );

  const lowStockItems = SAMPLE_INVENTORY.filter(
    (item) => evaluateStockStatus(item.onHand, item.threshold).needsReorder
  ).slice(0, 2);
  const emailSubjectItem = lowStockItems[0];

  const stageHeader =
    activeIndex === 0
      ? {
          title: 'BOQ Cost Allocation',
          subtitle: 'McCulloch Circle Residence · Budget vs. recorded spend',
          pill: '3 Key Lines',
        }
      : activeIndex === 1
      ? {
          title: 'Schedule Activity Feed',
          subtitle: 'Overdue deliverables traced to named site owners',
          pill: `${overdueTasks.length} Overdue`,
        }
      : {
          title: 'Material Threshold Monitor',
          subtitle: 'Live site balances and scheduled 06:00 CST owner digest',
          pill: `${lowStockItems.length} Below Min`,
        };

  return (
    <LayoutGroup id={`decision-stage-${layoutGroupId}`}>
      <div className="rounded-[20px] bg-white border border-[#E2E6EE] shadow-[0_4px_20px_rgba(16,24,40,0.06)] overflow-hidden">
        {/* Crisp white PBM app panel header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#E2E6EE] bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-base font-semibold text-[#1E1B39] font-display truncate">
              {stageHeader.title}
            </div>
            <div className="text-xs text-[#96A0B6] truncate mt-0.5">
              {stageHeader.subtitle}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center px-2.5 py-1 rounded-[8px] bg-white border border-[#E2E6EE] text-[11px] font-medium text-[#40444C] shadow-[0_1px_2px_rgba(16,24,40,0.05)]">
              {stageHeader.pill}
            </span>
            <div aria-hidden="true" className="flex items-center gap-1.5">
              {[0, 1, 2].map((idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-5 bg-[#229EFF]'
                      : 'w-1.5 bg-[#D9D9D9]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Soft PBM #F9FAFB inner workspace */}
        <div className="p-4 sm:p-5 bg-[#F9FAFB]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.24,
                ease: EASE_SMOOTH,
              }}
            >
              {/* STAGE 0: BOQ Allocation & Cost Variance Cards */}
              {activeIndex === 0 && (
                <div className="space-y-3">
                  <div
                    role="list"
                    aria-label="BOQ cost variance lines"
                    className="space-y-2.5"
                  >
                    {featuredCostLines.map((line, idx) => {
                      const v = computeVariance(line.budget, line.actual);
                      const isSelected = line.id === activeCostLine.id;
                      const basePct = (line.budget / maxCostVal) * 100;
                      const withinPct =
                        (Math.min(line.actual, line.budget) / maxCostVal) * 100;
                      const overPct =
                        line.actual > line.budget
                          ? ((line.actual - line.budget) / maxCostVal) * 100
                          : 0;
                      const savePct =
                        line.actual < line.budget
                          ? ((line.budget - line.actual) / maxCostVal) * 100
                          : 0;

                      const pillClass =
                        v.status === 'Over Budget'
                          ? 'bg-[#F9CBCB] text-[#EB5757]'
                          : v.status === 'Watch'
                          ? 'bg-[#FFE4B0] text-[#E89900]'
                          : 'bg-[#C4EED8] text-[#3BB774]';

                      return (
                        <div key={line.id} role="listitem" className="relative">
                          <button
                            type="button"
                            onClick={() => setSelectedCostId(line.id)}
                            aria-pressed={isSelected}
                            className={`relative w-full text-left bg-[#FEFEFE] border rounded-[10px] px-4 py-3.5 shadow-[0_2px_2px_rgba(0,0,0,0.02)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#229EFF] ${
                              isSelected
                                ? 'border-[#229EFF]'
                                : 'border-[#E2E6EE] hover:border-[#C7D2E5]'
                            }`}
                          >
                            {isSelected && (
                              <motion.div
                                layoutId="decision-cost-active"
                                transition={
                                  prefersReducedMotion
                                    ? { duration: 0 }
                                    : SPRING_SNAPPY
                                }
                                className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#229EFF] pointer-events-none"
                              />
                            )}

                            <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-[#1E1B39] truncate">
                                  {line.category}
                                </div>
                                <div className="text-[11px] mt-0.5">
                                  <span className="text-[#A3A3A3]">
                                    BOQ Baseline:{' '}
                                  </span>
                                  <span className="font-mono tabular-nums font-medium text-[#1E1B39]">
                                    {formatCurrency(line.budget)}
                                  </span>
                                </div>
                              </div>

                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-[14px] text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap shrink-0 ${pillClass}`}
                              >
                                {formatSignedCurrency(v.varianceAmount)} (
                                {v.variancePct > 0
                                  ? `+${v.variancePct}%`
                                  : `${v.variancePct}%`}
                                )
                              </span>
                            </div>

                            {/* Signature PBM inset-shadow progress bar */}
                            <div className="relative h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                              <motion.div
                                className="absolute inset-y-0 left-0 bg-[#229EFF] rounded-l-full"
                                initial={
                                  prefersReducedMotion
                                    ? { width: `${withinPct}%` }
                                    : { width: 0 }
                                }
                                animate={{ width: `${withinPct}%` }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.55,
                                  delay: idx * 0.06,
                                  ease: EASE_SMOOTH,
                                }}
                              />
                              {overPct > 0 && (
                                <motion.div
                                  className="absolute inset-y-0 bg-[#EB5757] rounded-r-full"
                                  style={{ left: `${basePct}%` }}
                                  initial={
                                    prefersReducedMotion
                                      ? { width: `${overPct}%` }
                                      : { width: 0 }
                                  }
                                  animate={{ width: `${overPct}%` }}
                                  transition={{
                                    duration: prefersReducedMotion ? 0 : 0.45,
                                    delay: 0.18 + idx * 0.06,
                                    ease: EASE_SMOOTH,
                                  }}
                                />
                              )}
                              {savePct > 0 && (
                                <motion.div
                                  className="absolute inset-y-0 bg-[#3BB774] rounded-r-full"
                                  style={{ left: `${withinPct}%` }}
                                  initial={
                                    prefersReducedMotion
                                      ? { width: `${savePct}%` }
                                      : { width: 0 }
                                  }
                                  animate={{ width: `${savePct}%` }}
                                  transition={{
                                    duration: prefersReducedMotion ? 0 : 0.4,
                                    delay: 0.2 + idx * 0.06,
                                    ease: EASE_SMOOTH,
                                  }}
                                />
                              )}
                              <div
                                aria-hidden="true"
                                className="absolute inset-y-0 w-[1.5px] bg-[#1E1B39]/75"
                                style={{ left: `calc(${basePct}% - 0.75px)` }}
                              />
                            </div>

                            <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px]">
                              <span>
                                <span className="text-[#A3A3A3]">Cost Code: </span>
                                <span className="font-mono font-semibold text-[#1E1B39]">
                                  {line.code}
                                </span>
                              </span>
                              <span>
                                <span className="text-[#A3A3A3]">Actual: </span>
                                <span className="font-mono tabular-nums font-semibold text-[#1E1B39]">
                                  {formatCurrency(line.actual)}
                                </span>
                              </span>
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Clean white Cost Detail card with Burn Ratio Dial */}
                  <div className="bg-white border border-[#E2E6EE] rounded-[10px] p-4 shadow-[0_2px_3px_rgba(0,0,0,0.04)]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeCostLine.id}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 4 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: -4 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.18,
                          ease: EASE_SMOOTH,
                        }}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:divide-x sm:divide-[#E2E6EE]"
                      >
                        <StageBurnDial
                          burnPct={activeBurnPct}
                          status={activeCostVariance.status}
                          reducedMotion={prefersReducedMotion}
                        />

                        <div className="sm:pl-4 min-w-0 flex-1 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="w-6 h-6 rounded-full bg-[#E8F1FA] text-[#1A47B8] font-mono text-[10px] font-semibold flex items-center justify-center shrink-0">
                                {getInitials(activeCostLine.owner)}
                              </span>
                              <span className="text-xs font-semibold text-[#1E1B39] truncate">
                                {activeCostLine.owner}
                              </span>
                            </div>
                            <span className="inline-flex items-center px-2 py-0.5 rounded-[8px] bg-[#E8F1FA] text-[#1A47B8] font-mono text-[11px] font-medium">
                              {activeCostLine.code}
                            </span>
                          </div>
                          <p className="text-xs text-[#626C83] leading-relaxed">
                            {activeCostLine.note}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {/* STAGE 1: Authentic PBM Activity-Feed Overdue Work Cards */}
              {activeIndex === 1 && (
                <div className="space-y-3">
                  <div
                    role="list"
                    aria-label="Overdue site deliverables"
                    className="bg-white border border-[#E2E6EE] rounded-[12px] divide-y divide-[#E2E6EE] shadow-[0_2px_3px_rgba(0,0,0,0.04)] overflow-hidden"
                  >
                    {overdueTasks.map((task, idx) => {
                      const driftPct = Math.min(34 + task.daysOverdue * 10, 100);
                      const isHigh = task.daysOverdue >= 5;

                      return (
                        <div
                          key={task.id}
                          role="listitem"
                          className="p-4 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span
                                aria-hidden="true"
                                className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 ${
                                  isHigh ? 'bg-[#EB5757]' : 'bg-[#E89900]'
                                }`}
                              />
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-[#1E1B39] leading-snug">
                                  {task.title}
                                </div>
                                <div className="mt-0.5 text-xs text-[#A3A3A3] truncate">
                                  {task.projectName} · {task.milestone}
                                </div>
                              </div>
                            </div>

                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-[8px] font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                                isHigh
                                  ? 'bg-[#F9CBCB] text-[#EB5757]'
                                  : 'bg-[#FFE4B0] text-[#E89900]'
                              }`}
                            >
                              {task.daysOverdue}d overdue
                            </span>
                          </div>

                          {/* Inset drift bar */}
                          <div className="pl-5">
                            <div className="h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                              <motion.div
                                className={`h-full rounded-full ${
                                  isHigh ? 'bg-[#EB5757]' : 'bg-[#229EFF]'
                                }`}
                                initial={
                                  prefersReducedMotion
                                    ? { width: `${driftPct}%` }
                                    : { width: 0 }
                                }
                                animate={{ width: `${driftPct}%` }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.55,
                                  delay: idx * 0.08,
                                  ease: EASE_SMOOTH,
                                }}
                              />
                            </div>
                          </div>

                          <div className="pl-5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="w-5 h-5 rounded-full bg-[#E8F1FA] text-[#1A47B8] font-mono text-[10px] font-semibold flex items-center justify-center shrink-0">
                                {getInitials(task.owner)}
                              </span>
                              <span className="text-[#A3A3A3]">Owner:</span>
                              <span className="font-semibold text-[#1E1B39] truncate">
                                {task.owner}
                              </span>
                              <span className="text-[#A3A3A3] hidden sm:inline truncate">
                                · {task.ownerRole}
                              </span>
                            </div>
                            <span className="font-mono tabular-nums text-[#A3A3A3] shrink-0">
                              Due {task.dueDate.replace(', 2026', '')}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="px-1 flex items-center justify-between gap-2 text-xs text-[#96A0B6]">
                    <span>Every slipped deliverable maps to a single owner</span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-[8px] bg-[#E8F1FA] text-[#1A47B8] font-mono text-[11px] font-medium shrink-0">
                      2 Active Builds
                    </span>
                  </div>
                </div>
              )}

              {/* STAGE 2: Authentic PBM Material Allocation + Scheduled Owner Alert */}
              {activeIndex === 2 && (
                <div className="space-y-3">
                  <div
                    role="list"
                    aria-label="Materials below reorder threshold"
                    className="space-y-2.5"
                  >
                    {lowStockItems.map((item, idx) => {
                      const status = evaluateStockStatus(
                        item.onHand,
                        item.threshold
                      );
                      const maxScale = Math.max(
                        item.threshold * 1.35,
                        item.onHand,
                        1
                      );
                      const fillPct = Math.min((item.onHand / maxScale) * 100, 100);
                      const thresholdPct = Math.min(
                        (item.threshold / maxScale) * 100,
                        94
                      );

                      return (
                        <div
                          key={item.id}
                          role="listitem"
                          className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] px-4 py-3.5 shadow-[0_2px_2px_rgba(0,0,0,0.02)] space-y-2.5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-[#1E1B39] truncate">
                                {item.material}
                              </div>
                              <div className="text-[11px] mt-0.5">
                                <span className="text-[#A3A3A3]">
                                  Threshold:{' '}
                                </span>
                                <span className="font-mono tabular-nums font-medium text-[#1E1B39]">
                                  {item.threshold} {item.unit}
                                </span>
                              </div>
                            </div>

                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[14px] bg-[#F9CBCB] text-[#EB5757] font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap shrink-0">
                              {item.onHand} / {item.threshold} {item.unit}
                            </span>
                          </div>

                          {/* Signature PBM inset level bar + dashed threshold mark */}
                          <div className="relative h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-visible">
                            <div className="absolute inset-0 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full bg-[#229EFF]"
                                initial={
                                  prefersReducedMotion
                                    ? { width: `${fillPct}%` }
                                    : { width: 0 }
                                }
                                animate={{ width: `${fillPct}%` }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.6,
                                  delay: idx * 0.08,
                                  ease: EASE_SMOOTH,
                                }}
                              />
                            </div>
                            <div
                              aria-hidden="true"
                              title={`Reorder threshold: ${item.threshold} ${item.unit}`}
                              className="absolute -top-1 -bottom-1 border-l-[1.5px] border-dashed border-[#EB5757]"
                              style={{ left: `${thresholdPct}%` }}
                            />
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span className="truncate">
                              <span className="text-[#A3A3A3]">Site: </span>
                              <span className="font-semibold text-[#1E1B39]">
                                {item.projectName}
                              </span>
                            </span>
                            <span className="shrink-0">
                              <span className="text-[#A3A3A3]">Deficit: </span>
                              <span className="font-mono tabular-nums font-semibold text-[#EB5757]">
                                -{status.deficit} {item.unit}
                              </span>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Activity-Feed-style Scheduled Owner Alert Card */}
                  {emailSubjectItem && (
                    <div className="bg-white border border-[#E2E6EE] rounded-[10px] p-4 shadow-[0_2px_3px_rgba(0,0,0,0.04)] space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#1E1B39]">
                          <span
                            aria-hidden="true"
                            className="w-2.5 h-2.5 rounded-full bg-[#EB5757] shrink-0"
                          />
                          <Mail
                            className="w-3.5 h-3.5 text-[#1A47B8] shrink-0"
                            aria-hidden="true"
                          />
                          <span>Scheduled Owner Reorder Alert</span>
                        </div>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-[8px] bg-[#FFE4B0] text-[#E89900] font-mono text-[10px] font-semibold">
                          06:00 CST Digest
                        </span>
                      </div>

                      <div className="pl-5 space-y-1 text-xs">
                        <div className="font-mono text-[11px] text-[#A3A3A3] truncate">
                          To: {emailSubjectItem.ownerEmail}
                        </div>
                        <div className="font-medium text-[#1E1B39]">
                          {emailSubjectItem.material} below{' '}
                          {emailSubjectItem.threshold} {emailSubjectItem.unit}
                        </div>
                        <p className="text-[#626C83] leading-relaxed">
                          Scoped exclusively to {emailSubjectItem.assignedOwner}’s
                          assigned SKUs on each scheduled refresh.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </LayoutGroup>
  );
}
