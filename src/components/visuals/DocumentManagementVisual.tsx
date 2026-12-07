import { useId, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Check, Clock, FileText } from 'lucide-react';

type DocDiscipline = 'all' | 'drawings' | 'permits';

interface ControlledDocument {
  id: string;
  code: string;
  title: string;
  version: string;
  discipline: 'drawings' | 'permits';
  disciplineLabel: string;
  projectName: string;
  status: 'Approved' | 'In Review' | 'Verified';
  owner: string;
  updatedAt: string;
  fileMeta: string;
  changelog: string;
  signOffs: { reviewer: string; role: string; state: 'Approved' | 'Pending' }[];
}

const SAMPLE_DOCUMENTS: ControlledDocument[] = [
  {
    id: 'doc-a201',
    code: 'A-201',
    title: 'Third-Floor Structural Framing Plan',
    version: 'v2.4',
    discipline: 'drawings',
    disciplineLabel: 'Drawings',
    projectName: 'McCulloch Circle Residence',
    status: 'Approved',
    owner: 'A. Chidolue',
    updatedAt: 'Nov 28, 2026',
    fileMeta: 'PDF · 14.2 MB',
    changelog:
      'Updated cantilevered balcony steel beam callouts and shear wall hold-down schedule per SEOR addendum #2.',
    signOffs: [
      { reviewer: 'A. Chidolue', role: 'Project Director', state: 'Approved' },
      { reviewer: 'M. Okafor', role: 'Site Superintendent', state: 'Approved' },
    ],
  },
  {
    id: 'doc-m104',
    code: 'M-104',
    title: 'MEP Riser & Chilled Water Layout',
    version: 'v1.8',
    discipline: 'drawings',
    disciplineLabel: 'Drawings',
    projectName: 'Atlantis Tower',
    status: 'In Review',
    owner: 'D. Brooks',
    updatedAt: 'Dec 1, 2026',
    fileMeta: 'DWG / PDF · 22.8 MB',
    changelog:
      'Revised shaft routing for Levels 6 to 10 following ceiling plenum clash coordination with glazing contractor.',
    signOffs: [
      { reviewer: 'D. Brooks', role: 'MEP Coordinator', state: 'Approved' },
      { reviewer: 'S. Mercer', role: 'Design Coordination', state: 'Pending' },
    ],
  },
  {
    id: 'doc-s012',
    code: 'S-012',
    title: 'City Foundation & Steel Permit',
    version: 'v1.0',
    discipline: 'permits',
    disciplineLabel: 'Permits & Specs',
    projectName: 'McCulloch Circle Residence',
    status: 'Verified',
    owner: 'R. Alvarez',
    updatedAt: 'Nov 19, 2026',
    fileMeta: 'Signed PDF · 4.6 MB',
    changelog:
      'Municipal structural inspection stamp recorded and linked directly to Phase 02 and Phase 03 completion milestones.',
    signOffs: [
      { reviewer: 'R. Alvarez', role: 'Civil & Concrete Lead', state: 'Approved' },
      { reviewer: 'City Inspector', role: 'Permitting Record', state: 'Approved' },
    ],
  },
  {
    id: 'doc-sp088',
    code: 'SP-088',
    title: 'Curtain Wall Glazing Performance Spec',
    version: 'v3.1',
    discipline: 'permits',
    disciplineLabel: 'Permits & Specs',
    projectName: 'Atlantis Tower',
    status: 'Approved',
    owner: 'K. Tran',
    updatedAt: 'Nov 30, 2026',
    fileMeta: 'PDF · 6.4 MB',
    changelog:
      'Confirmed wind-load thermal break rating and bronze anodized finish schedule referenced by PO-2044.',
    signOffs: [
      { reviewer: 'K. Tran', role: 'Envelope Lead', state: 'Approved' },
      { reviewer: 'A. Chidolue', role: 'Project Director', state: 'Approved' },
    ],
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive Document Management & Revision Control UI Asset (Document Management module).
 * Styled to match the PBM Figma App design language.
 */
export function DocumentManagementVisual() {
  const layoutGroupId = useId();
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<DocDiscipline>('all');
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_DOCUMENTS[0].id);

  const visibleDocs =
    filter === 'all'
      ? SAMPLE_DOCUMENTS
      : SAMPLE_DOCUMENTS.filter((doc) => doc.discipline === filter);

  const selectedDoc =
    visibleDocs.find((doc) => doc.id === selectedId) ?? visibleDocs[0] ?? SAMPLE_DOCUMENTS[0];

  const handleFilterChange = (nextFilter: DocDiscipline) => {
    setFilter(nextFilter);
    const nextVisible =
      nextFilter === 'all'
        ? SAMPLE_DOCUMENTS
        : SAMPLE_DOCUMENTS.filter((doc) => doc.discipline === nextFilter);
    if (nextVisible.length > 0 && !nextVisible.some((d) => d.id === selectedId)) {
      setSelectedId(nextVisible[0].id);
    }
  };

  const getStatusStyle = (status: ControlledDocument['status']) => {
    switch (status) {
      case 'Approved':
        return { dot: 'bg-[#3BB774]', pill: 'bg-[#C4EED8] text-[#3BB774]' };
      case 'In Review':
        return { dot: 'bg-[#E89900]', pill: 'bg-[#FFE4B0] text-[#E89900]' };
      case 'Verified':
        return { dot: 'bg-[#229EFF]', pill: 'bg-[#E8F1FA] text-[#1A47B8]' };
    }
  };

  return (
    <LayoutGroup id={layoutGroupId}>
      <div className="bg-white border border-[#E2E6EE] rounded-[20px] shadow-[0_4px_20px_rgba(16,24,40,0.06)] overflow-hidden">
        {/* Clean PBM App panel header + #F1F3F9 discipline filter tabs */}
        <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#E2E6EE] flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#1E1B39] tracking-tight">
                Document Control &amp; Revisions
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-[8px] bg-[#E8F1FA] text-[#1A47B8] text-[11px] font-medium font-mono tabular-nums">
                {visibleDocs.length} Files
              </span>
            </div>
            <p className="text-xs text-[#96A0B6]">
              Controlled drawings, permits, and specification approvals tied to each build
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter documents by discipline"
            className="inline-flex flex-wrap items-center p-1 bg-[#F1F3F9] border border-[#E2E6EE] rounded-[10px] gap-0.5"
          >
            {(
              [
                ['all', 'All Files'],
                ['drawings', 'Drawings'],
                ['permits', 'Permits & Specs'],
              ] as const
            ).map(([key, label]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(key)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-[8px] transition-colors cursor-pointer ${
                    active ? 'text-[#1E1B39]' : 'text-[#626C83] hover:text-[#1E1B39]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="doc-filter-pill"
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

        {/* Cool #F9FAFB inner workspace */}
        <div className="p-4 sm:p-5 bg-[#F9FAFB] space-y-4">
          {/* Clickable rounded-[10px] document cards */}
          <div className="relative space-y-2.5">
            <AnimatePresence initial={false} mode="popLayout">
              {visibleDocs.map((doc) => {
                const active = doc.id === selectedDoc.id;
                const style = getStatusStyle(doc.status);

                return (
                  <motion.button
                    key={doc.id}
                    type="button"
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -5 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    onClick={() => setSelectedId(doc.id)}
                    aria-pressed={active}
                    className={`relative w-full text-left bg-[#FEFEFE] rounded-[10px] px-4 py-3.5 border transition-colors cursor-pointer shadow-[0_2px_2px_rgba(0,0,0,0.02)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#229EFF] ${
                      active ? 'border-[#229EFF]' : 'border-[#E2E6EE] hover:border-[#CBD5E1]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="doc-active-row"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 400, damping: 34 }
                        }
                        className="absolute inset-0 rounded-[10px] bg-[#E8F1FA]/30 border border-[#229EFF] pointer-events-none"
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative z-10 space-y-2">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 ${style.dot}`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-[13px] sm:text-sm font-semibold text-[#1E1B39] leading-snug">
                              <span className="font-mono text-[#1A47B8] mr-1.5">{doc.code}</span>
                              {doc.title}
                            </div>
                            <div className="text-[11px] text-[#A3A3A3]">
                              Project:{' '}
                              <span className="text-[#40444C] font-medium">{doc.projectName}</span>{' '}
                              · {doc.fileMeta}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 pl-5 sm:pl-0">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-[14px] bg-[#E8F1FA] text-[#1E1B39] text-[11px] font-semibold font-mono tabular-nums">
                            {doc.version}
                          </span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-[8px] text-[11px] font-medium ${style.pill}`}
                          >
                            {doc.status}
                          </span>
                        </div>
                      </div>

                      <div className="pl-5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="text-[#A3A3A3]">
                          Discipline:{' '}
                          <span className="text-[#1E1B39] font-semibold">{doc.disciplineLabel}</span>{' '}
                          · Owner:{' '}
                          <span className="text-[#1E1B39] font-semibold">{doc.owner}</span>
                        </span>
                        <span className="text-[#A3A3A3] font-mono tabular-nums">
                          Updated:{' '}
                          <span className="text-[#40444C] font-medium">{doc.updatedAt}</span>
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>

          {/* AnimatePresence Revision & Sign-Off Inspector */}
          <div className="bg-white border border-[#E2E6EE] rounded-[12px] p-4 shadow-[0_2px_2px_rgba(0,0,0,0.02)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDoc.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="space-y-3.5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E6EE]">
                  <div className="inline-flex items-center gap-2 font-semibold text-[#1E1B39]">
                    <FileText className="w-4 h-4 text-[#1A47B8] shrink-0" aria-hidden="true" />
                    <span>
                      {selectedDoc.code} · {selectedDoc.title}
                    </span>
                  </div>
                  <span className="font-mono tabular-nums text-[11px] text-[#626C83]">
                    Latest revision {selectedDoc.version} · {selectedDoc.updatedAt}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-[#626C83]">Revision Notes</div>
                  <p className="text-[#40444C] leading-relaxed">{selectedDoc.changelog}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {selectedDoc.signOffs.map((signOff) => {
                    const isApproved = signOff.state === 'Approved';
                    return (
                      <div
                        key={signOff.reviewer}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-[8px] bg-[#F9FAFB] border border-[#E2E6EE]"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-[#1E1B39] truncate">
                            {signOff.reviewer}
                          </div>
                          <div className="text-[11px] text-[#96A0B6] truncate">{signOff.role}</div>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[8px] text-[11px] font-medium shrink-0 ${
                            isApproved
                              ? 'bg-[#C4EED8] text-[#3BB774]'
                              : 'bg-[#FFE4B0] text-[#E89900]'
                          }`}
                        >
                          {isApproved ? (
                            <Check className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                          ) : (
                            <Clock className="w-3 h-3" aria-hidden="true" />
                          )}
                          {signOff.state}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </LayoutGroup>
  );
}
