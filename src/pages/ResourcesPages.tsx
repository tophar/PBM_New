import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Loader2,
  PlayCircle,
} from 'lucide-react';
import { Link } from '../components/RouterContext';
import { DemoCloseBand } from '../components/SharedSections';
import { FormCaptcha, isCaptchaEnabled } from '../components/FormCaptcha';
import {
  ElevationReveal,
  PBM_EASE,
  PBM_SPRING,
} from '../components/ScrollAnimations';
import { SPREADSHEET_COMPARISON, WEBINARS, type WebinarItem } from '../data/pbmContent';
import {
  ApiError,
  fetchPublicEvents,
  registerForEvent,
  type PublicEvent,
} from '../services/apiService';

type ComparisonCategory = 'all' | 'oversight' | 'execution';

const WORKFLOW_METADATA: Record<
  string,
  {
    category: Exclude<ComparisonCategory, 'all'>;
    spreadsheetState: string;
    pbmState: string;
  }
> = {
  'Gathering portfolio status across builds': {
    category: 'oversight',
    spreadsheetState: 'Manual weekly merge',
    pbmState: 'Live organization-scoped BI',
  },
  'Tracing a budget variance to its cause': {
    category: 'oversight',
    spreadsheetState: 'Fragmented workbook tabs',
    pbmState: 'Direct BOQ drill-through',
  },
  'Finding overdue tasks and owners': {
    category: 'execution',
    spreadsheetState: 'Static schedule exports',
    pbmState: 'Live owner exception queue',
  },
  'Alerting owners when materials run low': {
    category: 'execution',
    spreadsheetState: 'Reactive job-site call',
    pbmState: 'Scheduled threshold email',
  },
  'Assembling executive and stakeholder reports': {
    category: 'oversight',
    spreadsheetState: 'Manual slide assembly',
    pbmState: 'Automated summary cadence',
  },
};

export function ResourcesHubPage() {
  const hubItems = [
    {
      title: 'PBM vs. Spreadsheets',
      description:
        'Side-by-side workflow comparison covering portfolio status gathering, budget variance investigation, overdue task follow-up, and low-stock owner alerts.',
      cta: 'Read the Comparison',
      to: '/resources/pbm-vs-spreadsheets',
    },
    {
      title: 'Webinars & Events',
      description:
        'Register for upcoming live construction management walkthroughs or watch recorded sessions covering embedded analytics and the 21-day onboarding roadmap.',
      cta: 'Browse Webinars',
      to: '/resources/webinars',
    },
    {
      title: 'Support & Sign-In',
      description:
        'Direct subscriber sign-in access, confirmed support contacts, and departmental onboarding guidance for active PBM teams.',
      cta: 'Visit Support',
      to: '/support',
    },
  ];

  return (
    <div>
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ElevationReveal className="max-w-3xl space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
              Guides, comparisons, and briefings for construction teams.
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[65ch]">
              Grouped by what you need next, whether you are comparing PBM against spreadsheets,
              joining a live product walkthrough, or accessing subscriber support.
            </p>
          </ElevationReveal>

          <div className="mt-16 pt-12 border-t border-[#E6E2D8] grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-[#E6E2D8]">
            {hubItems.map((item, idx) => (
              <div
                key={item.to}
                className={`flex flex-col justify-between space-y-6 ${
                  idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                }`}
              >
                <div className="space-y-3">
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{item.description}</p>
                </div>
                <Link
                  to={item.to}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#246CC3] hover:text-[#0F2744] transition-colors"
                >
                  <span>{item.cta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DemoCloseBand />
    </div>
  );
}

export function ComparisonPage() {
  const [category, setCategory] = useState<ComparisonCategory>('all');
  const [activeWorkflow, setActiveWorkflow] = useState<string>(
    SPREADSHEET_COMPARISON[0].workflow
  );

  const filteredRows =
    category === 'all'
      ? SPREADSHEET_COMPARISON
      : SPREADSHEET_COMPARISON.filter(
          (row) => WORKFLOW_METADATA[row.workflow]?.category === category
        );

  const selectedRow =
    filteredRows.find((r) => r.workflow === activeWorkflow) ?? filteredRows[0];
  const selectedMeta = WORKFLOW_METADATA[selectedRow.workflow];

  const handleCategoryChange = (nextCat: ComparisonCategory) => {
    setCategory(nextCat);
    const nextFiltered =
      nextCat === 'all'
        ? SPREADSHEET_COMPARISON
        : SPREADSHEET_COMPARISON.filter(
            (row) => WORKFLOW_METADATA[row.workflow]?.category === nextCat
          );
    if (nextFiltered.length > 0 && !nextFiltered.some((r) => r.workflow === activeWorkflow)) {
      setActiveWorkflow(nextFiltered[0].workflow);
    }
  };

  return (
    <div>
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <ElevationReveal className="max-w-3xl space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
                PBM vs. Spreadsheets
              </h1>
              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[65ch]">
                Spreadsheets work for a single static budget table, until multiple active builds,
                subcontractor handoffs, and material deliveries drift out of sync. Compare five
                daily construction workflows side by side.
              </p>
            </ElevationReveal>

            {/* Warm-stone segmented workflow filter */}
            <div
              role="tablist"
              aria-label="Filter comparison workflows"
              className="inline-flex items-center p-1 bg-[#F3F1EC] border border-[#E6E2D8] rounded-lg self-start lg:self-end shrink-0"
            >
              {(
                [
                  ['all', 'All workflows'],
                  ['oversight', 'Cost, BI & Reports'],
                  ['execution', 'Tasks & Stock'],
                ] as const
              ).map(([val, label]) => {
                const isActive = category === val;
                return (
                  <button
                    key={val}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(val)}
                    className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      isActive ? 'text-[#0F2744]' : 'text-[#4B5563] hover:text-[#111827]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="comparison-category-pill"
                        transition={PBM_SPRING}
                        className="absolute inset-0 bg-white rounded-md shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Flat interactive comparison surface (zero HTML tables, zero nested cards) */}
          <div className="mt-14 border-t border-[#E6E2D8]">
            {/* Active Workflow Focus Strip */}
            <div className="py-8 sm:py-10 border-b border-[#E6E2D8] bg-[#F3F1EC]/75 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRow.workflow}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: PBM_EASE }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0F2744]">
                      {selectedRow.workflow}
                    </h2>
                    <Link
                      to={selectedRow.modulePath}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#246CC3] hover:text-[#0F2744] transition-colors self-start sm:self-auto"
                    >
                      <span>See {selectedRow.moduleName}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 pt-2">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#DDD8CC]">
                        <span className="text-xs font-semibold text-[#6B7280]">
                          Disconnected Spreadsheets
                        </span>
                        {selectedMeta && (
                          <span className="text-xs font-medium text-amber-800">
                            {selectedMeta.spreadsheetState}
                          </span>
                        )}
                      </div>
                      <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                        {selectedRow.spreadsheets}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#246CC3]/35">
                        <span className="text-xs font-semibold text-[#0F2744]">
                          Personal Build Manager (PBM)
                        </span>
                        {selectedMeta && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#246CC3]">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{selectedMeta.pbmState}</span>
                          </span>
                        )}
                      </div>
                      <p className="text-sm sm:text-base text-[#111827] leading-relaxed">
                        {selectedRow.pbm}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Scannable Hairline Matrix Rows */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-8 pt-6 pb-3 text-xs font-semibold text-[#6B7280] border-b border-[#E6E2D8]">
              <div className="col-span-3">Construction Workflow</div>
              <div className="col-span-4">Disconnected Spreadsheets</div>
              <div className="col-span-5">Personal Build Manager (PBM)</div>
            </div>

            <div className="divide-y divide-[#E6E2D8]">
              {filteredRows.map((row) => {
                const isSelected = selectedRow.workflow === row.workflow;
                const meta = WORKFLOW_METADATA[row.workflow];

                return (
                  <motion.div
                    key={row.workflow}
                    layout
                    transition={{ duration: 0.22, ease: PBM_EASE }}
                    onClick={() => setActiveWorkflow(row.workflow)}
                    className={`relative py-6 transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#F3F1EC]/60' : 'hover:bg-[#F3F1EC]/35'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="comparison-active-rail"
                        transition={PBM_SPRING}
                        aria-hidden="true"
                        className="absolute left-0 top-3 bottom-3 w-[2.5px] rounded-full bg-[#246CC3]"
                      />
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start pl-4">
                      <div className="lg:col-span-3 space-y-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveWorkflow(row.workflow);
                          }}
                          className={`text-left text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                            isSelected
                              ? 'text-[#0F2744]'
                              : 'text-[#111827] hover:text-[#246CC3]'
                          }`}
                        >
                          {row.workflow}
                        </button>
                      </div>

                      <div className="lg:col-span-4 space-y-1.5">
                        <div className="lg:hidden text-xs font-semibold text-[#6B7280]">
                          Disconnected Spreadsheets
                        </div>
                        <p className="text-sm text-[#4B5563] leading-relaxed">{row.spreadsheets}</p>
                        {meta && (
                          <div className="text-xs text-[#6B7280]">{meta.spreadsheetState}</div>
                        )}
                      </div>

                      <div className="lg:col-span-5 space-y-2.5">
                        <div className="lg:hidden text-xs font-semibold text-[#0F2744]">
                          Personal Build Manager (PBM)
                        </div>
                        <p className="text-sm text-[#111827] leading-relaxed">{row.pbm}</p>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                          {meta && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F2744]">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#246CC3]"
                                aria-hidden="true"
                              />
                              {meta.pbmState}
                            </span>
                          )}
                          <Link
                            to={row.modulePath}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#246CC3] hover:text-[#0F2744]"
                          >
                            <span>See {row.moduleName}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <DemoCloseBand
        heading="Ready to move beyond disconnected project trackers?"
        body="Bring one of your current budget or schedule workbooks to a live demo and see how PBM structures it."
        secondaryLink={{ label: 'Take the Product Tour', to: '/platform/tour' }}
      />
    </div>
  );
}

interface UnifiedWebinarEvent extends WebinarItem {
  isLiveApi: boolean;
  meetingUrl?: string;
  replayUrl?: string;
}

const REFERRAL_OPTIONS = [
  'LinkedIn',
  'Email Newsletter',
  'Colleague Referral',
  'PBM Website',
  'Social Media',
  'Other',
];

function formatLiveEventDate(rawDate?: string): string {
  if (!rawDate) return 'Scheduled session';
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return rawDate;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(parsed);
}

function mapPublicEventToUnified(ev: PublicEvent): UnifiedWebinarEvent {
  const isPast = ev.status.toUpperCase() === 'PAST';
  const state: 'Upcoming' | 'On-Demand Replay' = isPast ? 'On-Demand Replay' : 'Upcoming';
  const timeText = [ev.startTime, ev.timezone].filter(Boolean).join(' ') || 'Live online session';

  return {
    id: ev.id,
    title: ev.title,
    state,
    date: formatLiveEventDate(ev.startDate),
    timeAndZone: timeText,
    duration: ev.location || 'Online Session',
    audience: ev.speaker
      ? `Hosted by ${ev.speaker}`
      : ev.category || 'Developers, Contractors & Project Teams',
    summary:
      ev.summary ||
      ev.description ||
      'Live product briefing and construction workflow Q&A with the Personal Build Manager team.',
    topics: [],
    isLiveApi: true,
    meetingUrl: ev.meetingUrl,
    replayUrl: ev.replayUrl,
  };
}

interface EventRegFormState {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  company: string;
  role: string;
  referralSource: string;
  question: string;
}

const EMPTY_EVENT_REG: EventRegFormState = {
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  company: '',
  role: '',
  referralSource: '',
  question: '',
};

export function WebinarsPage() {
  const [filter, setFilter] = useState<'all' | 'Upcoming' | 'On-Demand Replay'>('all');
  const [events, setEvents] = useState<UnifiedWebinarEvent[]>(() =>
    WEBINARS.map((w) => ({ ...w, isLiveApi: false }))
  );
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);

  const [selectedWebinarId, setSelectedWebinarId] = useState<string | null>(null);
  const [registeredMap, setRegisteredMap] = useState<
    Record<string, { message: string; meetingUrl?: string }>
  >({});
  const [regForm, setRegForm] = useState<EventRegFormState>(EMPTY_EVENT_REG);
  const [regError, setRegError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaResetKey, setCaptchaResetKey] = useState(0);

  useEffect(() => {
    let active = true;
    fetchPublicEvents()
      .then((liveEvents) => {
        if (!active) return;
        if (liveEvents.length > 0) {
          const mappedLive = liveEvents.map(mapPublicEventToUnified);
          const staticFallback = WEBINARS.map((w) => ({ ...w, isLiveApi: false }));
          setEvents([...mappedLive, ...staticFallback]);
        }
      })
      .catch(() => {
        // Keep static WEBINARS fallback seamlessly
      })
      .finally(() => {
        if (active) setIsLoadingEvents(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleWebinars =
    filter === 'all' ? events : events.filter((w) => w.state === filter);

  const handleRegisterSubmit = async (webinar: UnifiedWebinarEvent) => {
    setRegError('');

    if (!regForm.firstName.trim() || !regForm.lastName.trim()) {
      setRegError('Please enter both your first name and last name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(regForm.email.trim())) {
      setRegError('Please enter a valid work email address to continue.');
      return;
    }
    const phoneDigits = regForm.phoneNumber.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      setRegError('Please enter a valid phone number (at least 7 digits).');
      return;
    }
    if (isCaptchaEnabled && !captchaToken) {
      setRegError('Please complete the reCAPTCHA verification to continue.');
      return;
    }

    const questionParts: string[] = [];
    if (regForm.referralSource.trim()) {
      questionParts.push(`Referral Source: ${regForm.referralSource.trim()}`);
    }
    if (regForm.question.trim()) {
      questionParts.push(`Question: ${regForm.question.trim()}`);
    }
    const combinedQuestion = questionParts.join('\n') || undefined;

    if (!webinar.isLiveApi) {
      setRegisteredMap((prev) => ({
        ...prev,
        [webinar.id]: {
          message:
            webinar.state === 'Upcoming'
              ? 'Seat reserved. Calendar invite and join instructions have been queued for your inbox.'
              : 'Replay access unlocked. A direct streaming link and slide summary have been queued for your inbox.',
          meetingUrl: webinar.replayUrl || webinar.meetingUrl,
        },
      }));
      setRegForm(EMPTY_EVENT_REG);
      setSelectedWebinarId(null);
      return;
    }

    setIsRegistering(true);
    try {
      const res = await registerForEvent(webinar.id, {
        firstName: regForm.firstName.trim(),
        lastName: regForm.lastName.trim(),
        email: regForm.email.trim(),
        phoneNumber: regForm.phoneNumber.trim(),
        company: regForm.company.trim() || undefined,
        role: regForm.role.trim() || undefined,
        question: combinedQuestion,
        recaptchaToken: captchaToken ?? undefined,
      });

      setRegisteredMap((prev) => ({
        ...prev,
        [webinar.id]: {
          message:
            res.message ||
            (webinar.state === 'Upcoming'
              ? 'Seat confirmed. Calendar invite and join details have been sent to your email.'
              : 'Replay access unlocked. Check your inbox for the recording link.'),
          meetingUrl: res.meetingUrl || webinar.replayUrl || webinar.meetingUrl,
        },
      }));
      setRegForm(EMPTY_EVENT_REG);
      setSelectedWebinarId(null);
    } catch (err) {
      setCaptchaResetKey((prev) => prev + 1);
      if (err instanceof ApiError && err.statusCode === 409) {
        setRegError(err.message || 'This email address is already registered for this event.');
      } else {
        setRegError(
          err instanceof Error
            ? err.message
            : 'Unable to complete registration right now. Please try again.'
        );
      }
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div>
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E6E2D8]">
            <ElevationReveal className="max-w-2xl space-y-4">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
                Upcoming sessions and on-demand recordings.
              </h1>
              <p className="text-base text-[#4B5563] leading-relaxed max-w-[60ch]">
                Practical walkthroughs led by the PBM and DPAnalytics Solutions LLC delivery team.
              </p>
            </ElevationReveal>

            <div className="flex flex-wrap items-center gap-3 self-start">
              {isLoadingEvents && (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#6B7280]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  <span>Checking live schedule</span>
                </span>
              )}
              <div
                role="group"
                aria-label="Filter webinars by schedule state"
                className="inline-flex items-center p-1 bg-[#F3F1EC] border border-[#E6E2D8] rounded-lg gap-1"
              >
                {(
                  [
                    ['all', 'All Events'],
                    ['Upcoming', 'Upcoming'],
                    ['On-Demand Replay', 'On-Demand Replays'],
                  ] as const
                ).map(([value, label]) => {
                  const active = filter === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setFilter(value)}
                      className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active ? 'text-[#0F2744]' : 'text-[#4B5563] hover:text-[#111827]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="webinar-filter-pill"
                          transition={PBM_SPRING}
                          className="absolute inset-0 bg-white rounded-md shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-12">
            {visibleWebinars.map((webinar) => {
              const isExpanded = selectedWebinarId === webinar.id;
              const confirmedInfo = registeredMap[webinar.id];

              return (
                <article
                  key={webinar.id}
                  className="pt-6 border-t border-[#E6E2D8] flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-3">
                    <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111827] leading-snug">
                      {webinar.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4B5563]">
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold ${
                          webinar.state === 'Upcoming' ? 'text-[#246CC3]' : 'text-[#0F2744]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            webinar.state === 'Upcoming' ? 'bg-[#246CC3]' : 'bg-[#0F2744]'
                          }`}
                          aria-hidden="true"
                        />
                        {webinar.state}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{webinar.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{webinar.timeAndZone}</span>
                      <span aria-hidden="true">·</span>
                      <span>{webinar.duration}</span>
                    </div>

                    <p className="text-xs font-medium text-[#0F2744]">
                      Audience: {webinar.audience}
                    </p>
                    <p className="text-sm text-[#4B5563] leading-relaxed">{webinar.summary}</p>

                    {webinar.topics.length > 0 && (
                      <ul className="pt-2 space-y-1.5 text-xs text-[#4B5563]">
                        {webinar.topics.map((topic) => (
                          <li key={topic}>· {topic}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#E6E2D8]">
                    <AnimatePresence mode="wait">
                      {confirmedInfo ? (
                        <motion.div
                          key="confirmed"
                          role="status"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease: PBM_EASE }}
                          className="space-y-2.5 text-sm text-emerald-900 bg-emerald-50/80 border border-emerald-200 rounded-lg p-4"
                        >
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{confirmedInfo.message}</span>
                          </div>
                          {confirmedInfo.meetingUrl && (
                            <a
                              href={confirmedInfo.meetingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2744] hover:text-[#246CC3] pl-6"
                            >
                              <span>Open Session Link</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </motion.div>
                      ) : isExpanded ? (
                        <motion.div
                          key="form"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease: PBM_EASE }}
                          className="space-y-3.5 bg-white border border-[#E6E2D8] rounded-xl p-5 shadow-[0_12px_30px_-15px_rgba(15,39,68,0.10)]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-xs font-semibold text-[#0F2744]">
                              {webinar.state === 'Upcoming'
                                ? 'Register for this live session'
                                : 'Unlock on-demand replay'}
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedWebinarId(null);
                                setRegError('');
                              }}
                              className="text-xs text-[#6B7280] hover:text-[#111827] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label
                                htmlFor={`first-${webinar.id}`}
                                className="block text-xs font-medium text-[#111827] mb-1"
                              >
                                First name <span className="text-red-700">*</span>
                              </label>
                              <input
                                id={`first-${webinar.id}`}
                                type="text"
                                value={regForm.firstName}
                                onChange={(e) => {
                                  setRegForm({ ...regForm, firstName: e.target.value });
                                  setRegError('');
                                }}
                                placeholder="Jordan"
                                className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DDD8CC] rounded-md text-[#111827]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor={`last-${webinar.id}`}
                                className="block text-xs font-medium text-[#111827] mb-1"
                              >
                                Last name <span className="text-red-700">*</span>
                              </label>
                              <input
                                id={`last-${webinar.id}`}
                                type="text"
                                value={regForm.lastName}
                                onChange={(e) => {
                                  setRegForm({ ...regForm, lastName: e.target.value });
                                  setRegError('');
                                }}
                                placeholder="Mensah"
                                className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DDD8CC] rounded-md text-[#111827]"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label
                                htmlFor={`email-${webinar.id}`}
                                className="block text-xs font-medium text-[#111827] mb-1"
                              >
                                Work email <span className="text-red-700">*</span>
                              </label>
                              <input
                                id={`email-${webinar.id}`}
                                type="email"
                                value={regForm.email}
                                onChange={(e) => {
                                  setRegForm({ ...regForm, email: e.target.value });
                                  setRegError('');
                                }}
                                placeholder="name@company.com"
                                className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DDD8CC] rounded-md text-[#111827]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor={`phone-${webinar.id}`}
                                className="block text-xs font-medium text-[#111827] mb-1"
                              >
                                Phone number <span className="text-red-700">*</span>
                              </label>
                              <input
                                id={`phone-${webinar.id}`}
                                type="tel"
                                value={regForm.phoneNumber}
                                onChange={(e) => {
                                  setRegForm({ ...regForm, phoneNumber: e.target.value });
                                  setRegError('');
                                }}
                                placeholder="+234 803 555 0194"
                                className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DDD8CC] rounded-md text-[#111827]"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label
                                htmlFor={`company-${webinar.id}`}
                                className="block text-xs font-medium text-[#111827] mb-1"
                              >
                                Company <span className="text-[#6B7280] font-normal">(optional)</span>
                              </label>
                              <input
                                id={`company-${webinar.id}`}
                                type="text"
                                value={regForm.company}
                                onChange={(e) =>
                                  setRegForm({ ...regForm, company: e.target.value })
                                }
                                placeholder="Company name"
                                className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DDD8CC] rounded-md text-[#111827]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor={`role-${webinar.id}`}
                                className="block text-xs font-medium text-[#111827] mb-1"
                              >
                                Role <span className="text-[#6B7280] font-normal">(optional)</span>
                              </label>
                              <input
                                id={`role-${webinar.id}`}
                                type="text"
                                value={regForm.role}
                                onChange={(e) => setRegForm({ ...regForm, role: e.target.value })}
                                placeholder="Project Manager"
                                className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DDD8CC] rounded-md text-[#111827]"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label
                                htmlFor={`referral-${webinar.id}`}
                                className="block text-xs font-medium text-[#111827] mb-1"
                              >
                                How did you hear about us?
                              </label>
                              <select
                                id={`referral-${webinar.id}`}
                                value={regForm.referralSource}
                                onChange={(e) =>
                                  setRegForm({ ...regForm, referralSource: e.target.value })
                                }
                                className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DDD8CC] rounded-md text-[#111827]"
                              >
                                <option value="">Select source...</option>
                                {REFERRAL_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label
                                htmlFor={`question-${webinar.id}`}
                                className="block text-xs font-medium text-[#111827] mb-1"
                              >
                                Question for speaker
                              </label>
                              <input
                                id={`question-${webinar.id}`}
                                type="text"
                                value={regForm.question}
                                onChange={(e) =>
                                  setRegForm({ ...regForm, question: e.target.value })
                                }
                                placeholder="Optional topic or question"
                                className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DDD8CC] rounded-md text-[#111827]"
                              />
                            </div>
                          </div>

                          <FormCaptcha onChange={setCaptchaToken} resetKey={captchaResetKey} />

                          {regError && (
                            <p role="alert" className="text-xs text-red-700">
                              {regError}
                            </p>
                          )}

                          <button
                            type="button"
                            disabled={isRegistering}
                            onClick={() => void handleRegisterSubmit(webinar)}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] disabled:opacity-60 rounded-md whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
                          >
                            {isRegistering ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                <span>Submitting...</span>
                              </>
                            ) : webinar.state === 'Upcoming' ? (
                              <span>Confirm Seat</span>
                            ) : (
                              <span>Unlock Replay</span>
                            )}
                          </button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="cta"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.18 }}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedWebinarId(webinar.id);
                              setRegError('');
                              setRegForm(EMPTY_EVENT_REG);
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F2744] hover:bg-[#153D6F] rounded-md transition-colors cursor-pointer"
                          >
                            {webinar.state === 'Upcoming' ? (
                              <>
                                <Calendar className="w-4 h-4" aria-hidden="true" />
                                <span>Register for Live Session</span>
                              </>
                            ) : (
                              <>
                                <PlayCircle className="w-4 h-4" aria-hidden="true" />
                                <span>Watch On-Demand Replay</span>
                              </>
                            )}
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <DemoCloseBand
        heading="Prefer a private walkthrough for your leadership team?"
        body="Book a 1-on-1 demo focused strictly on your project structure, budgets, and team roles."
      />
    </div>
  );
}
