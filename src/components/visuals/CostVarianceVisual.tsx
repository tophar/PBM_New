import { useId, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from 'motion/react';
import { SAMPLE_PROJECTS } from '../../data/pbmContent';
import {
  computeVariance,
  formatCurrency,
  formatSignedCurrency,
} from '../../utils/portfolioMath';

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;
const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 36,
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
 * Radial SVG burn-ratio dial harmonized to the real PBM Figma app palette.
 */
function BurnRatioGauge({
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
  const rInner = 40;
  const rOuter = 52;
  const tickX1 = cx + rInner * Math.cos(baselineAngleRad);
  const tickY1 = cy - rInner * Math.sin(baselineAngleRad);
  const tickX2 = cx + rOuter * Math.cos(baselineAngleRad);
  const tickY2 = cy - rOuter * Math.sin(baselineAngleRad);

  return (
    <div className="flex flex-col items-center justify-center">
      <svg
        viewBox="0 0 128 68"
        fill="none"
        aria-hidden="true"
        className="w-32 h-[68px]"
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
            duration: reducedMotion ? 0 : 0.7,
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
      <div className="mt-1 text-[11px] font-medium text-[#96A0B6] text-center">
        of BOQ baseline
      </div>
    </div>
  );
}

/**
 * Interactive Cost Variance drill-through visual styled to the authentic PBM Figma app language.
 * Used on Cost Control module, Projects case study, & Product Tour Step 2.
 */
export function CostVarianceVisual() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const layoutGroupId = useId();
  const project = SAMPLE_PROJECTS[0];
  const [selectedLineId, setSelectedLineId] = useState(project.costLines[1].id);

  const selectedLine =
    project.costLines.find((l) => l.id === selectedLineId) ?? project.costLines[0];
  const selectedVariance = computeVariance(selectedLine.budget, selectedLine.actual);
  const selectedBurnPct =
    selectedLine.budget > 0
      ? (selectedLine.actual / selectedLine.budget) * 100
      : 0;

  const projectVariance = computeVariance(project.budgetTotal, project.spentTotal);
  const projectBurnPct =
    project.budgetTotal > 0
      ? (project.spentTotal / project.budgetTotal) * 100
      : 0;

  const maxLineValue = Math.max(
    ...project.costLines.map((l) => Math.max(l.budget, l.actual)),
    1
  );

  const overallScaleMax = Math.max(projectBurnPct + 6, 115);
  const overallBaselineMarkerPct = (100 / overallScaleMax) * 100;
  const overallWithinPct = (Math.min(projectBurnPct, 100) / overallScaleMax) * 100;
  const overallOverrunPct =
    projectBurnPct > 100
      ? ((projectBurnPct - 100) / overallScaleMax) * 100
      : 0;

  const projectPillClass =
    projectVariance.status === 'Over Budget'
      ? 'bg-[#F9CBCB] text-[#EB5757]'
      : projectVariance.status === 'Watch'
      ? 'bg-[#FFE4B0] text-[#E89900]'
      : 'bg-[#C4EED8] text-[#3BB774]';

  return (
    <LayoutGroup id={`cost-variance-${layoutGroupId}`}>
      <div className="relative bg-white border border-[#E2E6EE] rounded-[20px] shadow-[0_4px_20px_rgba(16,24,40,0.06)] overflow-hidden">
        {/* Clean white PBM app header (no heavy dark navy top bar) */}
        <div className="bg-white px-5 sm:px-6 py-4 border-b border-[#E2E6EE] flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-base sm:text-[18px] font-semibold tracking-tight text-[#1E1B39] font-display truncate">
              {project.name} · Cost Control
            </div>
            <div className="text-xs text-[#96A0B6] mt-0.5 truncate">
              BOQ budget alignment and expenditure variance drill-through
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center px-3 py-1 rounded-[8px] bg-white border border-[#E2E6EE] text-[11px] font-medium text-[#40444C] shadow-[0_1px_2px_rgba(16,24,40,0.05)]">
              Sample Environment
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-[8px] font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap ${projectPillClass}`}
            >
              {formatSignedCurrency(projectVariance.varianceAmount)} (
              {projectVariance.variancePct > 0
                ? `+${projectVariance.variancePct}%`
                : `${projectVariance.variancePct}%`}
              )
            </span>
          </div>
        </div>

        {/* Overall Project Variance Strip */}
        <div className="px-5 sm:px-6 py-4 bg-[#F9FAFB] border-b border-[#E2E6EE]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span>
                <span className="text-[#A3A3A3]">BOQ Baseline: </span>
                <span className="font-mono tabular-nums font-semibold text-[#1E1B39]">
                  {formatCurrency(project.budgetTotal)}
                </span>
              </span>
              <span>
                <span className="text-[#A3A3A3]">Recorded Spend: </span>
                <span className="font-mono tabular-nums font-semibold text-[#1E1B39]">
                  {formatCurrency(project.spentTotal)}
                </span>
              </span>
            </div>

            <span className="font-mono tabular-nums text-[11px] text-[#626C83]">
              Burn {projectBurnPct.toFixed(1)}% · {projectVariance.status}
            </span>
          </div>

          {/* Signature PBM inset-shadow overall bar */}
          <div className="relative h-[6px] rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-[#229EFF] rounded-l-full"
              initial={
                prefersReducedMotion
                  ? { width: `${overallWithinPct}%` }
                  : { width: 0 }
              }
              animate={{ width: `${overallWithinPct}%` }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
                ease: EASE_SMOOTH,
              }}
            />
            {overallOverrunPct > 0 && (
              <motion.div
                className="absolute inset-y-0 bg-[#EB5757] rounded-r-full"
                style={{ left: `${overallBaselineMarkerPct}%` }}
                initial={
                  prefersReducedMotion
                    ? { width: `${overallOverrunPct}%` }
                    : { width: 0 }
                }
                animate={{ width: `${overallOverrunPct}%` }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  delay: 0.22,
                  ease: EASE_SMOOTH,
                }}
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 w-[1.5px] bg-[#1E1B39]"
              style={{ left: `calc(${overallBaselineMarkerPct}% - 0.75px)` }}
            />
          </div>
        </div>

        {/* Interactive BOQ Allocation / Variance Cards on soft #F9FAFB */}
        <div className="p-4 sm:p-6 bg-[#F9FAFB] space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#96A0B6]">
              <span>Select a BOQ line to inspect underlying expenditure detail</span>
              <div className="flex flex-wrap items-center gap-3.5 text-[#626C83]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-1.5 rounded-full bg-[#229EFF]" />
                  Within BOQ
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-1.5 rounded-full bg-[#EB5757]" />
                  Overrun
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-1.5 rounded-full bg-[#3BB774]" />
                  Savings
                </span>
              </div>
            </div>

            <div
              role="list"
              aria-label="BOQ cost codes"
              className="space-y-2.5"
            >
              {project.costLines.map((line, idx) => {
                const v = computeVariance(line.budget, line.actual);
                const isSelected = line.id === selectedLine.id;
                const burnRatioPct =
                  line.budget > 0 ? (line.actual / line.budget) * 100 : 0;

                const baselineWidthPct = (line.budget / maxLineValue) * 100;
                const withinWidthPct =
                  (Math.min(line.actual, line.budget) / maxLineValue) * 100;
                const overrunWidthPct =
                  line.actual > line.budget
                    ? ((line.actual - line.budget) / maxLineValue) * 100
                    : 0;
                const savingsWidthPct =
                  line.actual < line.budget
                    ? ((line.budget - line.actual) / maxLineValue) * 100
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
                      onClick={() => setSelectedLineId(line.id)}
                      aria-pressed={isSelected}
                      className={`relative w-full text-left bg-[#FEFEFE] border rounded-[10px] px-4 py-3.5 shadow-[0_2px_2px_rgba(0,0,0,0.02)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#229EFF] ${
                        isSelected
                          ? 'border-[#229EFF] bg-[#F8FBFF]'
                          : 'border-[#E2E6EE] hover:border-[#C7D2E5]'
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          layoutId="cost-line-active"
                          transition={
                            prefersReducedMotion ? { duration: 0 } : SPRING_SNAPPY
                          }
                          className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#229EFF] pointer-events-none"
                        />
                      )}

                      {/* Top row */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2.5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-mono text-[11px] font-semibold text-[#1A47B8] shrink-0">
                              {line.code}
                            </span>
                            <span className="text-sm font-semibold text-[#1E1B39] truncate">
                              {line.category}
                            </span>
                          </div>
                          <div className="text-[11px] mt-0.5 flex flex-wrap gap-x-3">
                            <span>
                              <span className="text-[#A3A3A3]">BOQ: </span>
                              <span className="font-mono tabular-nums font-medium text-[#1E1B39]">
                                {formatCurrency(line.budget)}
                              </span>
                            </span>
                            <span>
                              <span className="text-[#A3A3A3]">Actual: </span>
                              <span className="font-mono tabular-nums font-semibold text-[#1E1B39]">
                                {formatCurrency(line.actual)}
                              </span>
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-[14px] bg-[#E8F1FA] text-[11px] font-mono tabular-nums text-[#4F4F4F]">
                            <strong className="text-[#1E1B39] font-semibold mr-1">
                              {burnRatioPct.toFixed(0)}%
                            </strong>
                            used
                          </span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-[8px] font-mono tabular-nums text-[11px] font-semibold whitespace-nowrap ${pillClass}`}
                          >
                            {formatSignedCurrency(v.varianceAmount)} (
                            {v.variancePct > 0
                              ? `+${v.variancePct}%`
                              : `${v.variancePct}%`}
                            )
                          </span>
                        </div>
                      </div>

                      {/* Signature PBM inset-shadow dual-track bar */}
                      <div className="relative h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                        <motion.div
                          className="absolute inset-y-0 left-0 bg-[#229EFF] rounded-l-full"
                          initial={
                            prefersReducedMotion
                              ? { width: `${withinWidthPct}%` }
                              : { width: 0 }
                          }
                          animate={{ width: `${withinWidthPct}%` }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.55,
                            delay: idx * 0.05,
                            ease: EASE_SMOOTH,
                          }}
                        />

                        {overrunWidthPct > 0 && (
                          <motion.div
                            className={`absolute inset-y-0 rounded-r-full ${
                              v.status === 'Over Budget'
                                ? 'bg-[#EB5757]'
                                : 'bg-[#E89900]'
                            }`}
                            style={{ left: `${baselineWidthPct}%` }}
                            initial={
                              prefersReducedMotion
                                ? { width: `${overrunWidthPct}%` }
                                : { width: 0 }
                            }
                            animate={{ width: `${overrunWidthPct}%` }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.45,
                              delay: 0.18 + idx * 0.05,
                              ease: EASE_SMOOTH,
                            }}
                          />
                        )}

                        {savingsWidthPct > 0 && (
                          <motion.div
                            className="absolute inset-y-0 bg-[#3BB774] rounded-r-full"
                            style={{ left: `${withinWidthPct}%` }}
                            initial={
                              prefersReducedMotion
                                ? { width: `${savingsWidthPct}%` }
                                : { width: 0 }
                            }
                            animate={{ width: `${savingsWidthPct}%` }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.4,
                              delay: 0.2 + idx * 0.05,
                              ease: EASE_SMOOTH,
                            }}
                          />
                        )}

                        <div
                          aria-hidden="true"
                          className="absolute inset-y-0 w-[1.5px] bg-[#1E1B39]/75"
                          style={{ left: `calc(${baselineWidthPct}% - 0.75px)` }}
                        />
                      </div>

                      {/* Bottom metadata row */}
                      <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px]">
                        <span className="truncate">
                          <span className="text-[#A3A3A3]">Cost Owner: </span>
                          <span className="font-semibold text-[#1E1B39]">
                            {line.owner}
                          </span>
                        </span>
                        <span className="shrink-0">
                          <span className="text-[#A3A3A3]">Status: </span>
                          <span className="font-semibold text-[#1E1B39]">
                            {v.status}
                          </span>
                        </span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clean white Underlying Cost Detail card */}
          <div className="bg-white border border-[#E2E6EE] rounded-[12px] p-4 sm:p-5 shadow-[0_2px_3px_rgba(0,0,0,0.04)] overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedLine.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 5 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.2,
                  ease: EASE_SMOOTH,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E6EE]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-[8px] bg-[#E8F1FA] text-[#1A47B8] font-mono text-[11px] font-semibold shrink-0">
                      {selectedLine.code}
                    </span>
                    <span className="text-sm font-semibold text-[#1E1B39] truncate font-display">
                      {selectedLine.category}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-[8px] font-mono tabular-nums text-[11px] font-semibold ${
                      selectedVariance.status === 'Over Budget'
                        ? 'bg-[#F9CBCB] text-[#EB5757]'
                        : selectedVariance.status === 'Watch'
                        ? 'bg-[#FFE4B0] text-[#E89900]'
                        : 'bg-[#C4EED8] text-[#3BB774]'
                    }`}
                  >
                    {selectedVariance.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-4 items-center md:divide-x md:divide-[#E2E6EE]">
                  {/* Left: Radial Burn Ratio Dial */}
                  <div className="md:col-span-3 flex items-center justify-center">
                    <BurnRatioGauge
                      burnPct={selectedBurnPct}
                      status={selectedVariance.status}
                      reducedMotion={prefersReducedMotion}
                    />
                  </div>

                  {/* Middle: Baseline vs Expenditure */}
                  <div className="md:col-span-4 md:pl-5 grid grid-cols-2 md:grid-cols-1 gap-3">
                    <div>
                      <div className="text-[11px] font-medium text-[#96A0B6]">
                        Approved Baseline
                      </div>
                      <div className="font-mono tabular-nums text-base font-bold text-[#1E1B39] mt-0.5">
                        {formatCurrency(selectedLine.budget)}
                      </div>
                    </div>
                    <div className="md:pt-2.5 md:border-t md:border-[#E2E6EE]">
                      <div className="text-[11px] font-medium text-[#96A0B6]">
                        Recorded Expenditure
                      </div>
                      <div className="flex flex-wrap items-baseline gap-2 mt-0.5">
                        <span className="font-mono tabular-nums text-base font-bold text-[#1E1B39]">
                          {formatCurrency(selectedLine.actual)}
                        </span>
                        <span
                          className={`font-mono tabular-nums text-xs font-semibold ${
                            selectedVariance.varianceAmount > 0
                              ? selectedVariance.status === 'Over Budget'
                                ? 'text-[#EB5757]'
                                : 'text-[#E89900]'
                              : 'text-[#34A644]'
                          }`}
                        >
                          ({formatSignedCurrency(selectedVariance.varianceAmount)})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Owner & Field Note */}
                  <div className="md:col-span-5 md:pl-5 space-y-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-7 h-7 rounded-full bg-[#E8F1FA] text-[#1A47B8] font-mono text-[11px] font-semibold flex items-center justify-center shrink-0">
                        {getInitials(selectedLine.owner)}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#1E1B39] truncate">
                          {selectedLine.owner}
                        </div>
                        <div className="text-[11px] text-[#A3A3A3]">
                          Cost Code Owner
                        </div>
                      </div>
                    </div>

                    <p className="pl-3 border-l-2 border-[#229EFF] text-xs text-[#626C83] leading-relaxed">
                      {selectedLine.note}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </LayoutGroup>
  );
}
