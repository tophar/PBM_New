import { useId, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Mail, RefreshCw } from 'lucide-react';
import { SAMPLE_INVENTORY } from '../../data/pbmContent';
import { evaluateStockStatus } from '../../utils/portfolioMath';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive Inventory Threshold Monitor & Scheduled Low-Stock Email Dispatch (Module & Tour Step 4).
 * Closely mirrors the real PBM Figma Inventory Dashboard (Material Allocation + Activity Feed).
 */
export function LowStockAlertVisual() {
  const layoutGroupId = useId();
  const prefersReducedMotion = useReducedMotion();
  const belowThreshold = SAMPLE_INVENTORY.filter(
    (item) => evaluateStockStatus(item.onHand, item.threshold).needsReorder
  );
  const [selectedId, setSelectedId] = useState(belowThreshold[0].id);
  const selectedItem =
    belowThreshold.find((i) => i.id === selectedId) ?? belowThreshold[0];
  const evalResult = evaluateStockStatus(selectedItem.onHand, selectedItem.threshold);

  const selectedFillPct = Math.min(
    100,
    Math.round((selectedItem.onHand / selectedItem.threshold) * 100)
  );
  const selectedShortfallPct = Math.max(0, 100 - selectedFillPct);

  return (
    <LayoutGroup id={layoutGroupId}>
      <div className="bg-[#F9FAFB] border border-[#E2E6EE] rounded-[20px] shadow-[0_4px_20px_rgba(16,24,40,0.06)] p-4 sm:p-5 space-y-4">
        {/* Top PBM Inventory Dashboard bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="space-y-0.5 min-w-0">
            <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#1E1B39] tracking-tight">
              Inventory Threshold Monitor
            </h3>
            <p className="text-xs text-[#96A0B6]">
              Material allocation balances, reorder thresholds, and scheduled owner alerts
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-white border border-[#E2E6EE] text-xs font-medium text-[#40444C] shadow-[0_1px_2px_rgba(16,24,40,0.05)]">
              <span className="w-2 h-2 rounded-full bg-[#EB5757]" aria-hidden="true" />
              <span className="font-mono tabular-nums">{belowThreshold.length} Below Threshold</span>
            </span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-[8px] bg-white border border-[#E2E6EE] text-xs font-medium text-[#626C83] shadow-[0_1px_2px_rgba(16,24,40,0.05)]">
              Redacted Sample
            </span>
          </div>
        </div>

        {/* Two-panel Figma Inventory Dashboard layout: Material Allocation (left) + Activity Feed / Alert (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left panel: Material Allocation & Thresholds */}
          <div className="lg:col-span-6 bg-white border border-[#E2E6EE] rounded-[16px] shadow-[0_2px_3px_rgba(0,0,0,0.06)] p-4 sm:p-5 flex flex-col space-y-3.5">
            <div className="pb-3 border-b border-[#E2E6EE] flex items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="text-[15px] font-semibold text-[#1E1B39]">
                  Material Allocation
                </div>
                <div className="text-xs text-[#96A0B6]">
                  Live stock progress against configured reorder thresholds
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-[8px] bg-[#F9CBCB] text-[#EB5757] text-[11px] font-medium shrink-0">
                Action Needed
              </span>
            </div>

            <div className="space-y-2.5 flex-1">
              {belowThreshold.map((item, idx) => {
                const active = item.id === selectedItem.id;
                const status = evaluateStockStatus(item.onHand, item.threshold);
                const maxScale = item.threshold / 0.72;
                const onHandPct = Math.max(8, Math.min(70, (item.onHand / maxScale) * 100));
                const thresholdPct = 72;
                const pctOfThreshold = Math.round((item.onHand / item.threshold) * 100);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={active}
                    className={`relative w-full text-left bg-[#FEFEFE] rounded-[10px] px-4 py-3.5 border transition-colors cursor-pointer shadow-[0_2px_2px_rgba(0,0,0,0.02)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#229EFF] ${
                      active
                        ? 'border-[#229EFF]'
                        : 'border-[#E2E6EE] hover:border-[#CBD5E1]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="stock-item-active"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 400, damping: 34 }
                        }
                        className="absolute inset-0 rounded-[10px] bg-[#E8F1FA]/30 border border-[#229EFF] pointer-events-none"
                      />
                    )}

                    <div className="relative z-10 space-y-2.5">
                      {/* Top row: Material title + Total Threshold + signature soft pill */}
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 space-y-0.5">
                          <div className="text-[13px] font-semibold text-[#40444C] leading-snug">
                            {item.material}
                          </div>
                          <div className="text-[11px] text-[#A3A3A3]">
                            Threshold:{' '}
                            <span className="text-[#1E1B39] font-semibold font-mono tabular-nums">
                              {item.threshold} {item.unit}
                            </span>{' '}
                            <span className="font-mono text-[#96A0B6]">· {item.sku}</span>
                          </div>
                        </div>

                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-[14px] text-[11px] font-semibold font-mono tabular-nums shrink-0 ${
                            active
                              ? 'bg-[#E8F1FA] text-[#4F4F4F]'
                              : 'bg-[#F9CBCB]/80 text-[#EB5757]'
                          }`}
                        >
                          <strong className={active ? 'text-[#1E1B39] mr-1' : 'mr-1'}>
                            {item.onHand}
                          </strong>
                          {item.unit} ({pctOfThreshold}%)
                        </span>
                      </div>

                      {/* Middle row: Signature PBM inset #D9D9D9 progress track with dashed reorder threshold line */}
                      <div className="relative h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                        {/* Subtle shortfall span up to threshold */}
                        <div
                          className="absolute top-0 bottom-0 bg-[#F9CBCB]/80"
                          style={{
                            left: `${onHandPct}%`,
                            width: `${Math.max(0, thresholdPct - onHandPct)}%`,
                          }}
                          aria-hidden="true"
                        />

                        {/* Animated stock level bar */}
                        <motion.div
                          initial={prefersReducedMotion ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.5,
                            delay: prefersReducedMotion ? 0 : idx * 0.05,
                            ease: EASE_OUT,
                          }}
                          style={{
                            width: `${onHandPct}%`,
                            transformOrigin: 'left center',
                          }}
                          className={`relative h-full rounded-l-full ${
                            active ? 'bg-[#229EFF]' : 'bg-[#EB5757]'
                          }`}
                        />

                        {/* Vertical dashed reorder threshold marker */}
                        <div
                          className="absolute top-0 bottom-0 border-l-[1.5px] border-dashed border-[#EB5757] z-10"
                          style={{ left: `${thresholdPct}%` }}
                          aria-hidden="true"
                        />
                      </div>

                      {/* Bottom row: Exact Figma Site Location & Owner pairs */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="text-[#A3A3A3]">
                          Site Location:{' '}
                          <span className="text-[#1E1B39] font-semibold">{item.projectName}</span>
                        </span>
                        <span className="text-[#A3A3A3]">
                          Owner:{' '}
                          <span className="text-[#1E1B39] font-semibold">{item.assignedOwner}</span>
                          <span className="text-[#EB5757] font-mono tabular-nums ml-1.5 font-medium">
                            (-{status.deficit})
                          </span>
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right panel: Activity Feed & Scheduled Owner Alert */}
          <div className="lg:col-span-6 bg-white border border-[#E2E6EE] rounded-[16px] shadow-[0_2px_3px_rgba(0,0,0,0.06)] p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              {/* Panel header */}
              <div className="pb-3 border-b border-[#E2E6EE] flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="text-[15px] font-semibold text-[#1E1B39]">
                    Activity Feed &amp; Scheduled Alert
                  </div>
                  <div className="text-xs text-[#96A0B6]">
                    Automated owner notification scoped to assigned SKU
                  </div>
                </div>
                <motion.span
                  key={`refresh-${selectedItem.id}`}
                  initial={prefersReducedMotion ? false : { opacity: 0.65 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[8px] bg-[#FFE4B0] text-[#E89900] text-[11px] font-medium shrink-0"
                >
                  <RefreshCw className="w-3 h-3" aria-hidden="true" />
                  Scheduled Refresh
                </motion.span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedItem.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  className="space-y-4"
                >
                  {/* Signature Activity Feed alert row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-[#EB5757] shrink-0 mt-1.5"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 space-y-0.5">
                        <div className="text-[13px] font-semibold text-[#1E1B39]">
                          Low Stock Alert Triggered
                        </div>
                        <div className="text-xs text-[#A3A3A3] truncate">
                          {selectedItem.material} dropped below {selectedItem.threshold}{' '}
                          {selectedItem.unit}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-[#A3A3A3] shrink-0">
                      06:00 CST
                    </span>
                  </div>

                  {/* Clean owner email dispatch card */}
                  <div className="bg-[#F9FAFB] border border-[#E2E6EE] rounded-[12px] p-4 space-y-3.5 text-xs">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E2E6EE]">
                      <div className="inline-flex items-center gap-1.5 font-semibold text-[#1E1B39]">
                        <Mail className="w-3.5 h-3.5 text-[#1A47B8]" aria-hidden="true" />
                        <span>Scheduled Owner Email</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-[8px] bg-[#E8F1FA] text-[#1A47B8] text-[11px] font-medium">
                        Queued
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="text-[#A3A3A3] w-14 shrink-0">To</span>
                        <span className="font-mono text-[#1E1B39] font-medium truncate">
                          {selectedItem.ownerEmail}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="text-[#A3A3A3] w-14 shrink-0">Subject</span>
                        <span className="font-semibold text-[#1E1B39] leading-snug">
                          PBM Low-Stock Notice — {selectedItem.sku} ({selectedItem.projectName})
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="text-[#A3A3A3] w-14 shrink-0">Refresh</span>
                        <span className="font-mono tabular-nums text-[#626C83]">
                          {selectedItem.lastRefreshed}
                        </span>
                      </div>
                    </div>

                    <p className="text-[#40444C] leading-relaxed">
                      Hello <span className="font-semibold text-[#1E1B39]">{selectedItem.assignedOwner}</span>,
                      your assigned material fell below its reorder threshold on the latest
                      scheduled refresh:
                    </p>

                    {/* White inner stock balance & shortfall meter */}
                    <div className="bg-white border border-[#E2E6EE] rounded-[10px] p-3.5 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-semibold text-[#1E1B39] leading-snug">
                            {selectedItem.material}
                          </div>
                          <div className="text-[11px] text-[#96A0B6] mt-0.5">
                            {selectedItem.projectName} · {selectedItem.sku}
                          </div>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-[8px] bg-[#F9CBCB] text-[#EB5757] text-[11px] font-semibold font-mono tabular-nums shrink-0">
                          -{evalResult.deficit} {selectedItem.unit}
                        </span>
                      </div>

                      <div className="h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden flex">
                        <motion.div
                          initial={prefersReducedMotion ? false : { width: 0 }}
                          animate={{ width: `${selectedFillPct}%` }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.42,
                            ease: EASE_OUT,
                          }}
                          className="h-full bg-[#229EFF]"
                        />
                        <motion.div
                          initial={prefersReducedMotion ? false : { width: 0 }}
                          animate={{ width: `${selectedShortfallPct}%` }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.48,
                            delay: prefersReducedMotion ? 0 : 0.06,
                            ease: EASE_OUT,
                          }}
                          className="h-full bg-[#EB5757]"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                        <span className="text-[#A3A3A3]">
                          On Hand:{' '}
                          <strong className="text-[#1E1B39]">
                            {selectedItem.onHand} {selectedItem.unit}
                          </strong>
                        </span>
                        <span className="text-[#A3A3A3]">
                          Threshold:{' '}
                          <strong className="text-[#1E1B39]">
                            {selectedItem.threshold} {selectedItem.unit}
                          </strong>
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-3 border-t border-[#E2E6EE] text-[11px] text-[#96A0B6] leading-relaxed">
              Low-stock alerts are delivered as scheduled emails evaluated against refreshed
              inventory records, scoped strictly to each item’s assigned owner.
            </div>
          </div>
        </div>
      </div>
    </LayoutGroup>
  );
}
