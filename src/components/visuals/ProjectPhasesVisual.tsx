import { useId, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';

interface ConstructionPhase {
  id: string;
  index: string;
  title: string;
  status: 'Completed' | 'In Progress';
  pct: number;
  dates: string;
  startMonth: number; // 0-indexed (0 = Jan)
  endMonth: number; // exclusive (12 = end of Dec)
  lead: string;
  milestoneSummary: string;
}

const MCCULLOCH_PHASES: ConstructionPhase[] = [
  {
    id: 'ph-01',
    index: '01',
    title: 'Pre-Construction & Permitting',
    status: 'Completed',
    pct: 100,
    dates: 'Jan – Feb 2025',
    startMonth: 0,
    endMonth: 2,
    lead: 'A. Chidolue · Project Director',
    milestoneSummary: 'Architectural plan sign-off, Houston municipal permits, and utility locates cleared.',
  },
  {
    id: 'ph-02',
    index: '02',
    title: 'Foundation & Post-Tension Slab',
    status: 'Completed',
    pct: 100,
    dates: 'Mar – Apr 2025',
    startMonth: 2,
    endMonth: 4,
    lead: 'R. Alvarez · Civil & Concrete Lead',
    milestoneSummary: 'Pier drilling, grade beams, and post-tension slab poured and stressed within baseline.',
  },
  {
    id: 'ph-03',
    index: '03',
    title: 'Structural Steel & Timber Framing',
    status: 'Completed',
    pct: 100,
    dates: 'May – Jul 2025',
    startMonth: 4,
    endMonth: 7,
    lead: 'M. Okafor · Site Superintendent',
    milestoneSummary: 'Three-story framing, cantilevered balcony steel beams, and roof decking inspected.',
  },
  {
    id: 'ph-04',
    index: '04',
    title: 'MEP Rough-In & Exterior Envelope',
    status: 'Completed',
    pct: 100,
    dates: 'Aug – Oct 2025',
    startMonth: 7,
    endMonth: 10,
    lead: 'D. Brooks · MEP Coordinator',
    milestoneSummary: 'Multi-zone HVAC, 400A electrical rough-in, limestone masonry, and stucco envelope sealed.',
  },
  {
    id: 'ph-05',
    index: '05',
    title: 'Interior Millwork, Glazing & Finishes',
    status: 'In Progress',
    pct: 84,
    dates: 'Nov – Dec 2025',
    startMonth: 10,
    endMonth: 12,
    lead: 'S. Mercer · Finish Coordinator',
    milestoneSummary: 'White oak stair treads staged; third-floor balcony glazing balustrade sign-off active.',
  },
];

const TIMELINE_TICKS = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec'];
const OVERALL_PCT = 84;
const RING_RADIUS = 22;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive Project Phase Timeline / Mini-Gantt UI Asset (Project Management module).
 * Styled to match the PBM Figma App design language.
 */
export function ProjectPhasesVisual() {
  const layoutGroupId = useId();
  const prefersReducedMotion = useReducedMotion();
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>('ph-05');
  const selectedPhase =
    MCCULLOCH_PHASES.find((p) => p.id === selectedPhaseId) ?? MCCULLOCH_PHASES[4];

  const completedCount = MCCULLOCH_PHASES.filter((p) => p.status === 'Completed').length;

  return (
    <LayoutGroup id={layoutGroupId}>
      <div className="bg-white border border-[#E2E6EE] rounded-[20px] shadow-[0_4px_20px_rgba(16,24,40,0.06)] overflow-hidden">
        {/* Clean PBM App panel header with circular completion gauge */}
        <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#E2E6EE] flex items-center justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#1E1B39] tracking-tight truncate">
                McCulloch Circle Residence
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-[8px] bg-[#E8F1FA] text-[#1A47B8] text-[11px] font-medium shrink-0">
                {completedCount} of {MCCULLOCH_PHASES.length} Complete
              </span>
            </div>
            <p className="text-xs text-[#96A0B6]">
              Houston, TX · 5,431 sq ft · 3-Story Custom Build · 2025 Schedule
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block text-right">
              <div className="text-xs font-semibold text-[#1E1B39]">Overall Progress</div>
              <div className="text-[11px] text-[#34A644] font-medium">Phase 05 Active</div>
            </div>
            <div
              className="relative w-14 h-14 flex items-center justify-center shrink-0"
              aria-label={`Overall completion ${OVERALL_PCT}%`}
            >
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
                <circle
                  cx="28"
                  cy="28"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#E2E6EE"
                  strokeWidth="4.5"
                />
                <motion.circle
                  cx="28"
                  cy="28"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#229EFF"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  initial={
                    prefersReducedMotion
                      ? { strokeDashoffset: RING_CIRCUMFERENCE * (1 - OVERALL_PCT / 100) }
                      : { strokeDashoffset: RING_CIRCUMFERENCE }
                  }
                  animate={{
                    strokeDashoffset: RING_CIRCUMFERENCE * (1 - OVERALL_PCT / 100),
                  }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: EASE_OUT }}
                />
              </svg>
              <span className="absolute text-xs font-mono tabular-nums font-bold text-[#1E1B39]">
                {OVERALL_PCT}%
              </span>
            </div>
          </div>
        </div>

        {/* Cool #F9FAFB inner canvas */}
        <div className="p-4 sm:p-5 bg-[#F9FAFB] space-y-3">
          {/* Cool #F1F3F9 sub-header strip */}
          <div className="px-4 py-2 rounded-[10px] bg-[#F1F3F9] border border-[#E2E6EE] grid grid-cols-12 items-center gap-3 text-[11px] font-semibold text-[#626C83]">
            <div className="col-span-12 sm:col-span-5">Construction Phase</div>
            <div className="hidden sm:flex col-span-7 justify-between font-mono pr-12">
              {TIMELINE_TICKS.map((month) => (
                <span key={month}>{month}</span>
              ))}
            </div>
          </div>

          {/* Clickable rounded-[10px] phase allocation rows */}
          <div className="space-y-2">
            {MCCULLOCH_PHASES.map((phase, idx) => {
              const isSelected = phase.id === selectedPhase.id;
              const isCompleted = phase.status === 'Completed';
              const leftPct = (phase.startMonth / 12) * 100;
              const spanPct = ((phase.endMonth - phase.startMonth) / 12) * 100;

              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setSelectedPhaseId(phase.id)}
                  aria-pressed={isSelected}
                  className={`relative w-full text-left bg-[#FEFEFE] rounded-[10px] px-4 py-3 border transition-colors cursor-pointer shadow-[0_2px_2px_rgba(0,0,0,0.02)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#229EFF] ${
                    isSelected
                      ? 'border-[#229EFF]'
                      : 'border-[#E2E6EE] hover:border-[#CBD5E1]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="phase-active-accent"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 400, damping: 34 }
                      }
                      className="absolute inset-0 rounded-[10px] bg-[#E8F1FA]/30 border border-[#229EFF] pointer-events-none"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative z-10 grid grid-cols-12 items-center gap-2.5 sm:gap-3">
                    {/* Phase label + status badge */}
                    <div className="col-span-12 sm:col-span-5 flex items-center gap-2.5 min-w-0">
                      {isCompleted ? (
                        <motion.span
                          initial={prefersReducedMotion ? false : { scale: 0.75, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.28,
                            delay: prefersReducedMotion ? 0 : idx * 0.05,
                            ease: EASE_OUT,
                          }}
                          className="w-5 h-5 rounded-full bg-[#C4EED8] text-[#3BB774] flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        </motion.span>
                      ) : (
                        <span
                          className="w-5 h-5 rounded-full bg-[#E8F1FA] flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <span className="w-2.5 h-2.5 rounded-full bg-[#229EFF]" />
                        </span>
                      )}

                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-semibold text-[#1E1B39] truncate">
                            <span className="font-mono text-[#96A0B6] mr-1.5">{phase.index}</span>
                            {phase.title}
                          </span>
                          <span
                            className={`sm:hidden px-2 py-0.5 rounded-[14px] font-mono tabular-nums text-[10px] font-semibold shrink-0 ${
                              isCompleted
                                ? 'bg-[#C4EED8] text-[#3BB774]'
                                : 'bg-[#E8F1FA] text-[#1A47B8]'
                            }`}
                          >
                            {phase.pct}%
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] bg-[#F1F3F9] text-[#626C83] font-mono tabular-nums">
                            {phase.dates}
                          </span>
                          {!isCompleted && (
                            <span className="text-[#1A47B8] font-medium">In Progress</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Signature PBM inset mini-Gantt progress bar */}
                    <div className="col-span-12 sm:col-span-7 flex items-center gap-3">
                      <div className="relative flex-1 h-[8px] rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                        <div
                          className="absolute inset-0 grid grid-cols-6 pointer-events-none"
                          aria-hidden="true"
                        >
                          {Array.from({ length: 6 }).map((_, i) => (
                            <div
                              key={i}
                              className="border-r border-white/50 last:border-r-0"
                            />
                          ))}
                        </div>

                        <div
                          className="absolute top-0 bottom-0 rounded-full bg-[#CBD5E1]/70 overflow-hidden"
                          style={{
                            left: `${leftPct}%`,
                            width: `${spanPct}%`,
                          }}
                        >
                          <motion.div
                            initial={prefersReducedMotion ? false : { scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.6,
                              delay: prefersReducedMotion ? 0 : 0.06 + idx * 0.06,
                              ease: EASE_OUT,
                            }}
                            style={{
                              width: `${phase.pct}%`,
                              transformOrigin: 'left center',
                            }}
                            className={`h-full rounded-full ${
                              isCompleted ? 'bg-[#3BB774]' : 'bg-[#229EFF]'
                            }`}
                          />
                        </div>
                      </div>

                      <span
                        className={`hidden sm:inline-flex items-center justify-center min-w-[46px] px-2 py-0.5 rounded-[14px] font-mono tabular-nums text-[11px] font-semibold shrink-0 ${
                          isCompleted
                            ? 'bg-[#C4EED8] text-[#3BB774]'
                            : 'bg-[#E8F1FA] text-[#1A47B8]'
                        }`}
                      >
                        {phase.pct}%
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile axis legend */}
          <div className="flex sm:hidden justify-between px-1 text-[10px] font-mono text-[#96A0B6]">
            <span>Jan 2025</span>
            <span>Jun 2025</span>
            <span>Dec 2025</span>
          </div>

          {/* Selected phase inspector white card */}
          <div className="bg-white border border-[#E2E6EE] rounded-[12px] p-4 shadow-[0_2px_2px_rgba(0,0,0,0.02)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPhase.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-[#1A47B8]">
                      Phase {selectedPhase.index}
                    </span>
                    <span className="font-semibold text-[#1E1B39]">{selectedPhase.title}</span>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-[8px] text-[11px] font-medium font-mono tabular-nums ${
                        selectedPhase.status === 'Completed'
                          ? 'bg-[#C4EED8] text-[#3BB774]'
                          : 'bg-[#E8F1FA] text-[#1A47B8]'
                      }`}
                    >
                      {selectedPhase.status} · {selectedPhase.pct}%
                    </span>
                  </div>
                  <p className="text-[#40444C] leading-relaxed">
                    {selectedPhase.milestoneSummary}
                  </p>
                </div>

                <div className="sm:text-right shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E2E6EE]">
                  <div className="text-[11px] text-[#A3A3A3]">
                    Lead:{' '}
                    <span className="font-semibold text-[#1E1B39]">{selectedPhase.lead}</span>
                  </div>
                  <div className="font-mono text-[11px] text-[#626C83] mt-0.5">
                    {selectedPhase.dates}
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
