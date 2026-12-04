import { useId, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { SAMPLE_TASKS } from '../../data/pbmContent';

const TASK_INSPECTION_DETAILS: Record<
  string,
  {
    impact: string;
    followUpStatus: string;
  }
> = {
  'tsk-101': {
    impact: 'Blocks third-floor balustrade glass fabrication release and exterior punch-list closeout.',
    followUpStatus: 'Escalated to glazing vendor · Revised shop drawing due tomorrow 10:00 CST',
  },
  'tsk-102': {
    impact: 'Required before utility energization walkthrough and final MEP trim sign-off.',
    followUpStatus: 'Owner notified · Load sheet review scheduled with electrical sub',
  },
  'tsk-103': {
    impact: 'Holds municipal framing green-tag for Lot 4 prior to rough-in trade mobilization.',
    followUpStatus: 'Field verification complete · Awaiting stamped PDF upload from SEOR',
  },
  'tsk-104': {
    impact: 'Gates drywall stocking sequence for Westheimer Units C & D.',
    followUpStatus: 'City inspection portal slot requested · Confirmation pending',
  },
  'tsk-105': {
    impact: 'Confirms final finish spec ahead of custom white oak tread installation.',
    followUpStatus: 'On track · Stain boards staged on site for owner review',
  },
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const MAX_DRIFT_DAYS = 7;

/**
 * Interactive Task Management & Overdue Schedule Queue (Module & Tour Step 3).
 * Styled to match the PBM Figma App design language.
 */
export function OverdueTasksVisual() {
  const layoutGroupId = useId();
  const prefersReducedMotion = useReducedMotion();
  const [filterMode, setFilterMode] = useState<'overdue' | 'all'>('overdue');
  const [expandedId, setExpandedId] = useState<string | null>(SAMPLE_TASKS[0]?.id ?? null);

  const overdueCount = SAMPLE_TASKS.filter((t) => t.status === 'Overdue').length;
  const visibleTasks =
    filterMode === 'overdue'
      ? SAMPLE_TASKS.filter((t) => t.status === 'Overdue')
      : SAMPLE_TASKS;

  const toggleExpand = (taskId: string) => {
    setExpandedId((prev) => (prev === taskId ? null : taskId));
  };

  return (
    <LayoutGroup id={layoutGroupId}>
      <div className="bg-white border border-[#E2E6EE] rounded-[20px] shadow-[0_4px_20px_rgba(16,24,40,0.06)] overflow-hidden">
        {/* Clean PBM App panel header */}
        <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#E2E6EE] flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#1E1B39] tracking-tight">
                Schedule &amp; Owner Queue
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-[8px] bg-[#F9CBCB] text-[#EB5757] text-[11px] font-medium font-mono tabular-nums">
                {overdueCount} Overdue
              </span>
            </div>
            <p className="text-xs text-[#96A0B6]">
              Deliverable ownership and schedule drift across active builds
            </p>
          </div>

          {/* PBM #F1F3F9 segmented toggle */}
          <div
            role="tablist"
            aria-label="Filter scheduled tasks"
            className="inline-flex items-center p-1 bg-[#F1F3F9] border border-[#E2E6EE] rounded-[10px] gap-0.5"
          >
            {(
              [
                ['overdue', 'Overdue Only'],
                ['all', 'All Tasks'],
              ] as const
            ).map(([key, label]) => {
              const active = filterMode === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilterMode(key)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-[8px] transition-colors cursor-pointer ${
                    active ? 'text-[#1E1B39]' : 'text-[#626C83] hover:text-[#1E1B39]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tasks-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 bg-white rounded-[8px] shadow-[0_1px_2px_rgba(16,24,40,0.06)]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cool #F9FAFB app canvas holding PBM Allocation + Activity-Feed task cards */}
        <div className="p-4 sm:p-5 bg-[#F9FAFB] space-y-3">
          <div className="relative space-y-2.5">
            <AnimatePresence initial={false} mode="popLayout">
              {visibleTasks.map((task, idx) => {
                const isOverdue = task.daysOverdue > 0;
                const isCritical = task.daysOverdue >= 4;
                const isExpanded = expandedId === task.id;
                const driftPct = isOverdue
                  ? Math.min(100, Math.max(22, Math.round((task.daysOverdue / MAX_DRIFT_DAYS) * 100)))
                  : 72;
                const details = TASK_INSPECTION_DETAILS[task.id] ?? {
                  impact: 'Tracked against active milestone completion target.',
                  followUpStatus: 'Assigned to site owner for scheduled check-in.',
                };

                const dotColor = isCritical
                  ? 'bg-[#EB5757]'
                  : isOverdue
                  ? 'bg-[#E89900]'
                  : 'bg-[#3BB774]';

                const pillClass = isCritical
                  ? 'bg-[#F9CBCB] text-[#EB5757]'
                  : isOverdue
                  ? 'bg-[#FFE4B0] text-[#E89900]'
                  : 'bg-[#C4EED8] text-[#3BB774]';

                const barColor = isCritical
                  ? 'bg-[#EB5757]'
                  : isOverdue
                  ? 'bg-[#E89900]'
                  : 'bg-[#229EFF]';

                return (
                  <motion.div
                    key={task.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className={`bg-[#FEFEFE] rounded-[10px] border transition-colors overflow-hidden shadow-[0_2px_2px_rgba(0,0,0,0.02)] ${
                      isExpanded
                        ? 'border-[#229EFF]'
                        : 'border-[#E2E6EE] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(task.id)}
                      className="w-full text-left px-4 py-3.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#229EFF]"
                    >
                      <div className="space-y-3">
                        {/* Top row: 10px Activity dot + title/milestone + semantic status pill */}
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 ${dotColor}`}
                              aria-hidden="true"
                            />
                            <div className="min-w-0 space-y-0.5">
                              <div className="text-[13px] sm:text-sm font-semibold text-[#1E1B39] leading-snug">
                                {task.title}
                              </div>
                              <div className="text-[11px] sm:text-xs text-[#A3A3A3]">
                                Milestone:{' '}
                                <span className="text-[#40444C] font-medium">{task.milestone}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pl-5 sm:pl-0">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-[8px] text-[11px] font-medium font-mono tabular-nums ${pillClass}`}
                            >
                              {isOverdue ? `+${task.daysOverdue}d Overdue` : 'On Track'}
                            </span>
                            <motion.span
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                              className="text-[#96A0B6]"
                              aria-hidden="true"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </motion.span>
                          </div>
                        </div>

                        {/* Middle row: Signature PBM inset progress/drift track */}
                        <div className="pl-5 sm:pl-5.5">
                          <div className="relative h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                            <motion.div
                              initial={prefersReducedMotion ? false : { scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: prefersReducedMotion ? 0 : 0.48,
                                delay: prefersReducedMotion ? 0 : idx * 0.04,
                                ease: EASE_OUT,
                              }}
                              style={{
                                width: `${driftPct}%`,
                                transformOrigin: 'left center',
                              }}
                              className={`h-full rounded-full ${barColor}`}
                            />
                          </div>
                        </div>

                        {/* Bottom row: Signature PBM Label: Value metadata pairs */}
                        <div className="pl-5 sm:pl-5.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px]">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                            <span className="text-[#A3A3A3]">
                              Site:{' '}
                              <span className="text-[#1E1B39] font-semibold">
                                {task.projectName}
                              </span>
                            </span>
                            <span className="text-[#A3A3A3]">
                              Owner:{' '}
                              <span className="text-[#1E1B39] font-semibold">{task.owner}</span>
                              <span className="text-[#96A0B6]"> · {task.ownerRole}</span>
                            </span>
                          </div>
                          <span className="text-[#A3A3A3] font-mono tabular-nums">
                            Due:{' '}
                            <span className="text-[#1E1B39] font-semibold">{task.dueDate}</span>
                          </span>
                        </div>
                      </div>
                    </button>

                    {/* Click-to-inspect drawer */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="details"
                          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 py-3 pl-9 bg-[#F9FAFB] border-t border-[#E2E6EE] grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                            <div className="space-y-0.5">
                              <div className="text-[11px] font-semibold text-[#626C83]">
                                Milestone Impact
                              </div>
                              <p className="text-[#40444C] leading-relaxed">{details.impact}</p>
                            </div>
                            <div className="space-y-0.5">
                              <div className="text-[11px] font-semibold text-[#626C83]">
                                Assigned Follow-Up
                              </div>
                              <p className="text-[#40444C] leading-relaxed">
                                {details.followUpStatus}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-[#96A0B6]">
            <span>Select any task card to inspect milestone impact and follow-up status.</span>
            <span className="font-mono tabular-nums hidden sm:inline">
              {visibleTasks.length} shown · Sample view
            </span>
          </div>
        </div>
      </div>
    </LayoutGroup>
  );
}
