import { useId, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Check, Clock, FileCheck2, Truck } from 'lucide-react';

interface PurchaseOrderItem {
  id: string;
  poNumber: string;
  title: string;
  projectName: string;
  vendor: string;
  amount: string;
  boqCode: string;
  status: 'Approved' | 'Pending Approval' | 'In Transit';
  fulfillmentPct: number;
  requestedBy: string;
  deliveryWindow: string;
  approvalSteps: { label: string; done: boolean; active?: boolean }[];
  note: string;
}

const SAMPLE_PURCHASE_ORDERS: PurchaseOrderItem[] = [
  {
    id: 'po-2041',
    poNumber: 'PO-2041',
    title: 'Structural Steel Requisition',
    projectName: 'McCulloch Circle Residence',
    vendor: 'Gulf Coast Steel Fabricators',
    amount: '$94,500',
    boqCode: 'BOQ-05',
    status: 'Approved',
    fulfillmentPct: 85,
    requestedBy: 'M. Okafor (Site Superintendent)',
    deliveryWindow: 'Dispatched · ETA Dec 4, 2026',
    approvalSteps: [
      { label: 'Site Requisition', done: true },
      { label: 'QS Budget Check', done: true },
      { label: 'PO Released', done: true },
    ],
    note: 'Cantilever balcony reinforcement beams fabricated and cleared for flatbed site delivery.',
  },
  {
    id: 'po-2044',
    poNumber: 'PO-2044',
    title: 'Bronze Glazing Package',
    projectName: 'Atlantis Tower',
    vendor: 'Apex Architectural Glass',
    amount: '$68,200',
    boqCode: 'BOQ-08',
    status: 'Pending Approval',
    fulfillmentPct: 45,
    requestedBy: 'K. Tran (Envelope Lead)',
    deliveryWindow: 'Awaiting final approval · 14-day lead',
    approvalSteps: [
      { label: 'Site Requisition', done: true },
      { label: 'QS Budget Check', done: false, active: true },
      { label: 'PO Released', done: false },
    ],
    note: 'Linked to approved glazing spec SP-088; awaiting final commercial sign-off from Quantity Surveying.',
  },
  {
    id: 'po-2048',
    poNumber: 'PO-2048',
    title: '3/4" Subfloor Sheathing',
    projectName: 'McCulloch Circle Residence',
    vendor: 'Lone Star Timber Supply',
    amount: '$29,700',
    boqCode: 'BOQ-06',
    status: 'In Transit',
    fulfillmentPct: 72,
    requestedBy: 'M. Okafor (Site Superintendent)',
    deliveryWindow: 'En route · 45 sheets scheduled Dec 3',
    approvalSteps: [
      { label: 'Site Requisition', done: true },
      { label: 'QS Budget Check', done: true },
      { label: 'PO Released', done: true },
    ],
    note: 'Auto-initiated from low-stock threshold notice for MAT-0412 to prevent framing crew downtime.',
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive Procurement & Purchase Order Workflow UI Asset (Procurement module).
 * Styled to match the PBM Figma App design language.
 */
export function ProcurementVisual() {
  const layoutGroupId = useId();
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_PURCHASE_ORDERS[0].id);

  const selectedPo =
    SAMPLE_PURCHASE_ORDERS.find((po) => po.id === selectedId) ?? SAMPLE_PURCHASE_ORDERS[0];

  const getStatusStyle = (status: PurchaseOrderItem['status']) => {
    switch (status) {
      case 'Approved':
        return {
          dot: 'bg-[#3BB774]',
          pill: 'bg-[#C4EED8] text-[#3BB774]',
          bar: 'bg-[#3BB774]',
        };
      case 'Pending Approval':
        return {
          dot: 'bg-[#E89900]',
          pill: 'bg-[#FFE4B0] text-[#E89900]',
          bar: 'bg-[#E89900]',
        };
      case 'In Transit':
        return {
          dot: 'bg-[#229EFF]',
          pill: 'bg-[#E8F1FA] text-[#1A47B8]',
          bar: 'bg-[#229EFF]',
        };
    }
  };

  return (
    <LayoutGroup id={layoutGroupId}>
      <div className="bg-white border border-[#E2E6EE] rounded-[20px] shadow-[0_4px_20px_rgba(16,24,40,0.06)] overflow-hidden">
        {/* Clean PBM App panel header */}
        <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#E2E6EE] flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#1E1B39] tracking-tight">
                Procurement &amp; Purchase Orders
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-[8px] bg-[#E8F1FA] text-[#1A47B8] text-[11px] font-medium font-mono tabular-nums">
                {SAMPLE_PURCHASE_ORDERS.length} Active POs
              </span>
            </div>
            <p className="text-xs text-[#96A0B6]">
              Material requisitions, vendor approvals, and site dispatch tracking
            </p>
          </div>
          <span className="inline-flex items-center px-3 py-1.5 rounded-[8px] bg-white border border-[#E2E6EE] text-xs font-medium text-[#626C83] shadow-[0_1px_2px_rgba(16,24,40,0.05)]">
            BOQ Linked
          </span>
        </div>

        {/* Cool #F9FAFB inner app canvas */}
        <div className="p-4 sm:p-5 bg-[#F9FAFB] space-y-4">
          {/* Signature PBM KPI strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] p-3.5 shadow-[0_2px_3px_rgba(0,0,0,0.06)] space-y-1">
              <div className="text-xs font-semibold text-[#96A0B6]">Committed PO Value</div>
              <div className="flex items-baseline gap-2 font-mono tabular-nums">
                <span className="text-lg font-bold text-[#1E1B39]">$192,400</span>
                <span className="text-xs font-semibold text-[#34A644]">(3 orders)</span>
              </div>
              <div className="text-[11px] text-[#A3A3A3]">
                Alignment: <span className="text-[#626C83] font-medium">Verified to BOQ</span>
              </div>
            </div>

            <div className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] p-3.5 shadow-[0_2px_3px_rgba(0,0,0,0.06)] space-y-1">
              <div className="text-xs font-semibold text-[#96A0B6]">Pending Sign-Off</div>
              <div className="flex items-baseline gap-2 font-mono tabular-nums">
                <span className="text-lg font-bold text-[#1E1B39]">1</span>
                <span className="text-xs font-semibold text-[#E89900]">($68,200)</span>
              </div>
              <div className="text-[11px] text-[#A3A3A3]">
                Queue: <span className="text-[#626C83] font-medium">QS Commercial Review</span>
              </div>
            </div>

            <div className="bg-[#FEFEFE] border border-[#E2E6EE] rounded-[10px] p-3.5 shadow-[0_2px_3px_rgba(0,0,0,0.06)] space-y-1">
              <div className="text-xs font-semibold text-[#96A0B6]">Active Dispatches</div>
              <div className="flex items-baseline gap-2 font-mono tabular-nums">
                <span className="text-lg font-bold text-[#1E1B39]">2</span>
                <span className="text-xs font-semibold text-[#34A644]">(On schedule)</span>
              </div>
              <div className="text-[11px] text-[#A3A3A3]">
                Sites: <span className="text-[#626C83] font-medium">McCulloch · Atlantis</span>
              </div>
            </div>
          </div>

          {/* Clickable rounded-[10px] PO cards */}
          <div className="space-y-2.5">
            {SAMPLE_PURCHASE_ORDERS.map((po, idx) => {
              const active = po.id === selectedPo.id;
              const style = getStatusStyle(po.status);

              return (
                <button
                  key={po.id}
                  type="button"
                  onClick={() => setSelectedId(po.id)}
                  aria-pressed={active}
                  className={`relative w-full text-left bg-[#FEFEFE] rounded-[10px] px-4 py-3.5 border transition-colors cursor-pointer shadow-[0_2px_2px_rgba(0,0,0,0.02)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#229EFF] ${
                    active ? 'border-[#229EFF]' : 'border-[#E2E6EE] hover:border-[#CBD5E1]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="procurement-active-row"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 400, damping: 34 }
                      }
                      className="absolute inset-0 rounded-[10px] bg-[#E8F1FA]/30 border border-[#229EFF] pointer-events-none"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative z-10 space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 ${style.dot}`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 space-y-0.5">
                          <div className="text-[13px] sm:text-sm font-semibold text-[#1E1B39] leading-snug">
                            <span className="font-mono text-[#1A47B8] mr-1.5">{po.poNumber}</span>
                            {po.title}
                          </div>
                          <div className="text-[11px] text-[#A3A3A3]">
                            Vendor: <span className="text-[#40444C] font-medium">{po.vendor}</span>{' '}
                            <span className="font-mono text-[#96A0B6]">· {po.boqCode}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 pl-5 sm:pl-0">
                        <span className="inline-flex items-center px-3 py-0.5 rounded-[14px] bg-[#E8F1FA] text-[#1E1B39] text-[11px] font-semibold font-mono tabular-nums">
                          {po.amount}
                        </span>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-[8px] text-[11px] font-medium ${style.pill}`}
                        >
                          {po.status}
                        </span>
                      </div>
                    </div>

                    {/* Signature PBM inset progress track */}
                    <div className="pl-5">
                      <div className="h-[6px] w-full rounded-full bg-[#D9D9D9] shadow-[inset_0_2px_2px_rgba(0,0,0,0.12)] overflow-hidden">
                        <motion.div
                          initial={prefersReducedMotion ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.5,
                            delay: prefersReducedMotion ? 0 : idx * 0.06,
                            ease: EASE_OUT,
                          }}
                          style={{
                            width: `${po.fulfillmentPct}%`,
                            transformOrigin: 'left center',
                          }}
                          className={`h-full rounded-full ${style.bar}`}
                        />
                      </div>
                    </div>

                    <div className="pl-5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="text-[#A3A3A3]">
                        Project:{' '}
                        <span className="text-[#1E1B39] font-semibold">{po.projectName}</span>
                      </span>
                      <span className="text-[#A3A3A3]">
                        Status:{' '}
                        <span className="text-[#40444C] font-medium">{po.deliveryWindow}</span>
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* AnimatePresence PO & Vendor Approval Inspector */}
          <div className="bg-white border border-[#E2E6EE] rounded-[12px] p-4 shadow-[0_2px_2px_rgba(0,0,0,0.02)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPo.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="space-y-3.5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E6EE]">
                  <div className="inline-flex items-center gap-2 font-semibold text-[#1E1B39]">
                    <FileCheck2 className="w-4 h-4 text-[#1A47B8] shrink-0" aria-hidden="true" />
                    <span>
                      {selectedPo.poNumber} · {selectedPo.title}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#626C83]">
                    <Truck className="w-3.5 h-3.5 text-[#229EFF]" aria-hidden="true" />
                    {selectedPo.deliveryWindow}
                  </span>
                </div>

                {/* 3-step approval trail */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {selectedPo.approvalSteps.map((step) => (
                    <div
                      key={step.label}
                      className="flex items-center gap-2 px-3 py-2 rounded-[8px] bg-[#F9FAFB] border border-[#E2E6EE]"
                    >
                      {step.done ? (
                        <span
                          className="w-4 h-4 rounded-full bg-[#C4EED8] text-[#3BB774] flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                        </span>
                      ) : step.active ? (
                        <span
                          className="w-4 h-4 rounded-full bg-[#FFE4B0] text-[#E89900] flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <Clock className="w-2.5 h-2.5" />
                        </span>
                      ) : (
                        <span
                          className="w-2.5 h-2.5 rounded-full bg-[#D9D9D9] mx-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`text-[11px] font-medium ${
                          step.done
                            ? 'text-[#1E1B39]'
                            : step.active
                            ? 'text-[#E89900]'
                            : 'text-[#96A0B6]'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                  <p className="text-[#40444C] leading-relaxed">{selectedPo.note}</p>
                  <div className="sm:text-right shrink-0 text-[11px] text-[#A3A3A3]">
                    Requested by:{' '}
                    <span className="font-semibold text-[#1E1B39]">{selectedPo.requestedBy}</span>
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
