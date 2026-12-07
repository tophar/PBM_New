import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  MonitorSmartphone,
  ShieldCheck,
} from 'lucide-react';
import { Link } from '../components/RouterContext';
import {
  CostVarianceVisual,
  LowStockAlertVisual,
  ModuleVisualFrame,
  OverdueTasksVisual,
  PortfolioDashboardPreview,
} from '../components/ProductVisuals';
import { DemoCloseBand, FaqAccordion } from '../components/SharedSections';
import {
  ElevationReveal,
  ParallaxDepth,
  PBM_EASE,
  PBM_SPRING,
  ScrollScrubbedTimeline,
  ScrollScrubbedTimelineItem,
  ScrollSplitPanel,
} from '../components/ScrollAnimations';
import {
  getModuleBySlug,
  MODULES,
  PLATFORM_FAQS,
  PROJECT_CASE_STUDIES,
} from '../data/pbmContent';
import { trackEvent } from '../utils/validation';

const ARCHITECTURE_STAGES = [
  {
    step: '01',
    title: 'Project Record',
    detail:
      'Phases, milestones, approved budget/BOQ baselines, and assigned team owners.',
  },
  {
    step: '02',
    title: 'Execution, Procurement & Documents',
    detail:
      'Field updates capture schedules, purchase requisitions, drawing revisions, cost entries, and material allocations against active sites.',
  },
  {
    step: '03',
    title: 'Alerts & Reporting',
    detail:
      'Scheduled low-stock emails reach assigned owners; structured summaries replace manual decks.',
  },
  {
    step: '04',
    title: 'In-App Portfolio BI',
    detail:
      'Open organization-scoped analytics directly inside PBM, with no separate Power BI sign-in required.',
  },
];

export function PlatformOverviewPage() {
  return (
    <div>
      {/* Platform Hero */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ElevationReveal className="max-w-3xl space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
              One view of project execution, costs, materials, and performance.
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[65ch]">
              Personal Build Manager links one authoritative project record directly to tasks,
              procurement, project documents, expenditure, inventory movements, automated updates,
              and embedded portfolio analytics so site teams and leadership always work from the
              same numbers.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/platform/tour"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] rounded-md transition-colors"
              >
                <span>Take the Interactive Product Tour</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/book-demo"
                onClick={() => trackEvent('demo_start', '/platform', { placement: 'hero' })}
                className="inline-flex items-center px-5 py-3 text-sm sm:text-base font-semibold text-[#0F2744] border border-[#DDD8CC] hover:border-[#0F2744] bg-white rounded-md transition-colors"
              >
                Book a Demo
              </Link>
            </div>
          </ElevationReveal>

          {/* Connected Data Architecture Strip (open timeline, zero nested cards) */}
          <div className="mt-16 pt-12 border-t border-[#E6E2D8]">
            <h2 className="text-lg font-bold tracking-[-0.02em] text-[#0F2744] mb-8">
              How one project record feeds every workflow
            </h2>
            <ScrollScrubbedTimeline orientation="horizontal" theme="light">
              {ARCHITECTURE_STAGES.map((stage, idx) => (
                <ScrollScrubbedTimelineItem
                  key={stage.step}
                  step={stage.step}
                  index={idx}
                  total={ARCHITECTURE_STAGES.length}
                >
                  <div className="space-y-2 pt-1 pr-2">
                    <h3 className="text-base font-bold text-[#0F2744]">{stage.title}</h3>
                    <p className="text-sm text-[#4B5563] leading-relaxed">{stage.detail}</p>
                  </div>
                </ScrollScrubbedTimelineItem>
              ))}
            </ScrollScrubbedTimeline>
          </div>
        </div>
      </section>

      {/* Live Sample Dashboard */}
      <section className="bg-[#F3F1EC] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="mb-10 max-w-2xl space-y-2.5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827]">
              Explore the portfolio-to-project workflow
            </h2>
            <p className="text-base text-[#4B5563] leading-relaxed">
              Select a build below and switch between Cost Variance, Overdue Tasks, and Low Stock to
              see how PBM connects portfolio oversight with operational accountability.
            </p>
          </div>
          <ParallaxDepth speed={14} scaleRange={[0.988, 1.008]}>
            <PortfolioDashboardPreview />
          </ParallaxDepth>
        </div>
      </section>

      {/* Eight Modules Directory (open hairline grid, no identical card boxes) */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl mb-14 space-y-2.5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827]">
              Eight modules designed for construction control
            </h2>
            <p className="text-base text-[#4B5563] leading-relaxed">
              Every module shares your organization’s project definitions and user access scope.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {MODULES.map((mod) => (
              <div
                key={mod.slug}
                className="pt-6 border-t border-[#E6E2D8] flex flex-col justify-between space-y-6"
              >
                <div className="space-y-2.5">
                  <h3 className="text-lg font-bold tracking-[-0.015em] text-[#0F2744]">
                    {mod.name}
                  </h3>
                  <p className="text-sm font-medium text-[#111827]">{mod.headline}</p>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{mod.outcome}</p>
                </div>
                <div>
                  <Link
                    to={mod.path}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#246CC3] hover:text-[#0F2744] transition-colors"
                  >
                    <span>Explore {mod.name}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Access, Security & Platform Coverage */}
      <section className="bg-[#F3F1EC] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ScrollSplitPanel
            mode="converge"
            distance={18}
            showCenterAxis={false}
            left={
              <div className="space-y-3 lg:pr-6">
                <ShieldCheck className="w-5 h-5 text-[#246CC3]" aria-hidden="true" />
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744]">
                  Embedded analytics scoped to your organization
                </h2>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[58ch]">
                  Authorized users open Business Intelligence dashboards directly inside PBM without
                  maintaining a separate Power BI sign-in. Organization-level scoping ensures
                  project records, expenditure details, and KPIs remain isolated to your company.
                </p>
              </div>
            }
            right={
              <div className="space-y-3 lg:pl-6 lg:border-l lg:border-[#DDD8CC]">
                <MonitorSmartphone className="w-5 h-5 text-[#246CC3]" aria-hidden="true" />
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744]">
                  Coordinated web and mobile coverage
                </h2>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[58ch]">
                  Office finance teams, project managers, and field coordinators work from unified
                  project data across web and mobile workflows. Exact platform entitlements and
                  device rollout details are confirmed during discovery.
                </p>
              </div>
            }
          />
        </div>
      </section>

      {/* Buyer FAQ */}
      <section className="bg-[#FAF9F6]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827]">
                Platform buyer FAQ
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Common questions from developers, contractors, finance teams, and IT reviewers
                evaluating Personal Build Manager.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={PLATFORM_FAQS} />
            </div>
          </div>
        </div>
      </section>

      <DemoCloseBand />
    </div>
  );
}

const TOUR_STEPS = [
  {
    step: 1,
    shortTitle: 'Portfolio Dashboard',
    title: 'Open the portfolio dashboard inside PBM',
    moduleName: 'Business Intelligence',
    modulePath: '/platform/business-intelligence',
    summary:
      'Start from an organization-scoped portfolio view showing total budget, actual spend, variance drift, overdue task totals, and low-stock items across every active build, without a separate Power BI sign-in.',
    transcript:
      'Step 1 Walkthrough: When leadership signs in to PBM, the embedded Business Intelligence view surfaces every active development in one consolidated table. Notice McCulloch Circle Residence showing +$84,200 spend variance and 2 overdue tasks. Clicking the project row immediately surfaces its cost, task, and material breakdown without exporting spreadsheets.',
  },
  {
    step: 2,
    shortTitle: 'Cost Variance',
    title: 'Investigate a budget variance down to the BOQ line item',
    moduleName: 'Project Expenditure & Cost Control',
    modulePath: '/platform/cost-control',
    summary:
      'Compare approved budget against recorded expenditure by cost code, then select any drifting category to read the underlying notes and cost owner.',
    transcript:
      'Step 2 Walkthrough: Inside Project Expenditure & Cost Control, each build’s spend is aligned to approved budget or BOQ categories. Selecting BOQ-05 (Structural Steel & Framing) reveals a +$56,500 (+14.5%) variance tied to cantilever beam reinforcement and steel delivery surcharges, owned by M. Okafor, so finance and project management can follow up immediately.',
  },
  {
    step: 3,
    shortTitle: 'Overdue Task Owner',
    title: 'Identify an overdue task and who owns the next step',
    moduleName: 'Task Management & Scheduling',
    modulePath: '/platform/task-management-scheduling',
    summary:
      'Filter straight to overdue deliverables to see which construction milestone is exposed, how many days it has slipped, and the named owner responsible.',
    transcript:
      'Step 3 Walkthrough: Switching to Task Management & Scheduling with the Overdue filter active highlights four behind-schedule deliverables across the portfolio. On McCulloch Circle Residence, the third-floor balcony glass balustrade shop drawings are 6 days overdue under Envelope & Glazing Sign-Off, assigned directly to Kevin Tran.',
  },
  {
    step: 4,
    shortTitle: 'Low-Stock Email',
    title: 'Review a scheduled low-stock email sent to the assigned owner',
    moduleName: 'Inventory Management',
    modulePath: '/platform/inventory-management',
    summary:
      'When refreshed inventory balances fall below threshold, PBM sends a scheduled email listing only the assigned items that need reordering.',
    transcript:
      'Step 4 Walkthrough: Inventory alerts run as scheduled emails evaluated against refreshed stock records. Selecting MAT-0412 (3/4" Tongue-and-Groove Subfloor Sheathing) shows 18 sheets on hand against a 45-sheet threshold (a 27-sheet shortfall). On the scheduled 06:00 CST refresh, assigned owner Michael Okafor receives a concise email scoped only to his items.',
  },
];

export function ProductTourPage() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  const currentStep = TOUR_STEPS[activeStepIndex];
  const progressRatio = (activeStepIndex + 1) / TOUR_STEPS.length;

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    trackEvent('tour_step_view', '/platform/tour', {
      step: idx + 1,
      stepTitle: TOUR_STEPS[idx].shortTitle,
    });
  };

  return (
    <div>
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <ElevationReveal className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
              Walk through four daily PBM workflows.
            </h1>
            <p className="text-base text-[#4B5563] leading-relaxed max-w-[65ch]">
              Step through a clearly labeled sample construction environment to see how PBM moves
              from executive portfolio oversight to cost variances, overdue owners, and scheduled
              material alerts.
            </p>
          </ElevationReveal>

          {/* Quiet animated tour progress rail + spring tab switcher */}
          <div className="mt-10 space-y-4">
            <div className="h-[2px] w-full rounded-full bg-[#E6E2D8] overflow-hidden">
              <motion.div
                initial={false}
                animate={{ scaleX: progressRatio }}
                transition={PBM_SPRING}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#246CC3]"
              />
            </div>

            <div
              role="tablist"
              aria-label="Product tour steps"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2"
            >
              {TOUR_STEPS.map((item, idx) => {
                const active = idx === activeStepIndex;
                const visited = idx < activeStepIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectStep(idx)}
                    className={`relative text-left px-4 py-3.5 rounded-lg transition-colors cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'text-[#4B5563] hover:text-[#0F2744] hover:bg-[#F3F1EC]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="tour-active-step-bg"
                        transition={PBM_SPRING}
                        className="absolute inset-0 bg-[#0F2744] rounded-lg"
                      />
                    )}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">
                        <span
                          className={`font-mono text-xs mr-2 ${
                            active ? 'text-blue-200' : 'text-[#6B7280]'
                          }`}
                        >
                          {item.step}.
                        </span>
                        {item.shortTitle}
                      </span>
                      {visited && !active && (
                        <Check
                          className="w-3.5 h-3.5 text-[#246CC3] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active step stage */}
          <div className="mt-10 pt-10 border-t border-[#E6E2D8] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: PBM_EASE }}
                  className="space-y-4"
                >
                  <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#111827] leading-snug">
                    {currentStep.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                    {currentStep.summary}
                  </p>

                  <div className="pt-2 space-y-3">
                    <Link
                      to={currentStep.modulePath}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#246CC3] hover:text-[#0F2744]"
                    >
                      <span>Explore {currentStep.moduleName}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>

                    <div>
                      <button
                        type="button"
                        aria-expanded={showTranscript}
                        onClick={() => setShowTranscript(!showTranscript)}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#4B5563] hover:text-[#0F2744] bg-white border border-[#DDD8CC] rounded-md px-3 py-2 cursor-pointer transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {showTranscript
                            ? 'Hide walkthrough transcript'
                            : 'Read walkthrough transcript'}
                        </span>
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {showTranscript && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: PBM_EASE }}
                          className="pl-4 border-l-2 border-[#DDD8CC] text-xs text-[#4B5563] leading-relaxed py-1"
                        >
                          {currentStep.transcript}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-5 border-t border-[#E6E2D8] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeStepIndex === 0}
                  onClick={() => handleSelectStep(activeStepIndex - 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md border border-[#DDD8CC] bg-white text-[#4B5563] disabled:opacity-40 hover:bg-[#F3F1EC] cursor-pointer disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                {activeStepIndex < TOUR_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => handleSelectStep(activeStepIndex + 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-md bg-[#246CC3] hover:bg-[#1D5AA3] text-white cursor-pointer transition-colors"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <Link
                    to="/book-demo"
                    onClick={() =>
                      trackEvent('demo_start', '/platform/tour', { placement: 'tour_end' })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-md bg-[#246CC3] hover:bg-[#1D5AA3] text-white transition-colors"
                  >
                    <span>Book a Demo</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStepIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: PBM_EASE }}
                >
                  {activeStepIndex === 0 && <PortfolioDashboardPreview />}
                  {activeStepIndex === 1 && <CostVarianceVisual />}
                  {activeStepIndex === 2 && <OverdueTasksVisual />}
                  {activeStepIndex === 3 && <LowStockAlertVisual />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <DemoCloseBand
        heading="Ready to walk through PBM with your own project structure?"
        body="Book a live session with DPAnalytics Solutions LLC to see how these four workflows map to your budgets, schedules, and inventory items."
      />
    </div>
  );
}

export function ModuleDetailPage({ slug }: { slug: string }) {
  const mod = getModuleBySlug(slug);
  if (!mod) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#0F2744]">Module not found</h1>
        <Link to="/platform" className="text-sm font-semibold text-[#246CC3]">
          Return to Platform Overview
        </Link>
      </div>
    );
  }

  const relatedModules = MODULES.filter((m) => mod.relatedSlugs.includes(m.slug));
  const relatedProjects = PROJECT_CASE_STUDIES.filter((p) =>
    mod.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <div>
      {/* Module Hero */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <ElevationReveal className="lg:col-span-5 space-y-5">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
                {mod.headline}
              </h1>
              <p className="text-base text-[#4B5563] leading-relaxed">{mod.outcome}</p>

              <div className="border-l-2 border-[#246CC3] pl-4 py-1 space-y-1">
                <div className="text-xs font-semibold text-[#0F2744]">
                  Why teams adopt {mod.name}
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">{mod.buyerProblem}</p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/book-demo"
                  onClick={() =>
                    trackEvent('demo_start', mod.path, {
                      placement: 'module_hero',
                      module: mod.slug,
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] rounded-md transition-colors"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/platform/tour"
                  className="inline-flex items-center px-5 py-3 text-sm font-semibold text-[#0F2744] bg-white border border-[#DDD8CC] hover:border-[#0F2744] rounded-md transition-colors"
                >
                  Take the Product Tour
                </Link>
              </div>
            </ElevationReveal>

            <div className="lg:col-span-7">
              <ParallaxDepth speed={14} scaleRange={[0.988, 1.008]}>
                <ModuleVisualFrame slug={mod.slug} />
              </ParallaxDepth>
            </div>
          </div>
        </div>
      </section>

      {/* Annotated Workflow (open horizontal scrubbed spine) */}
      <section className="bg-[#F3F1EC] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827]">
              {mod.workflowTitle}
            </h2>
          </div>

          <ScrollScrubbedTimeline orientation="horizontal" theme="light">
            {mod.workflowSteps.map((stepText, idx) => (
              <ScrollScrubbedTimelineItem
                key={stepText}
                step={`0${idx + 1}`}
                index={idx}
                total={mod.workflowSteps.length}
              >
                <p className="text-sm text-[#4B5563] leading-relaxed pt-1 pr-2">{stepText}</p>
              </ScrollScrubbedTimelineItem>
            ))}
          </ScrollScrubbedTimeline>
        </div>
      </section>

      {/* Relevant Capabilities + Entitlement Note */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827] mb-10">
            Core capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {mod.capabilities.map((cap) => (
              <div key={cap.title} className="pt-5 border-t border-[#E6E2D8] space-y-2">
                <div className="flex items-center gap-2 text-base font-bold text-[#0F2744]">
                  <Check className="w-4 h-4 text-[#246CC3] shrink-0" aria-hidden="true" />
                  <span>{cap.title}</span>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed pl-6">{cap.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 pt-6 border-t border-[#E6E2D8] text-xs text-[#6B7280] max-w-3xl leading-relaxed">
            Availability note: {mod.entitlementNote}
          </p>
        </div>
      </section>

      {/* Related Modules & Linked Projects */}
      <section className="bg-[#F3F1EC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-14">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744] mb-6">
              Connected PBM modules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedModules.map((rel) => (
                <Link
                  key={rel.slug}
                  to={rel.path}
                  className="group pt-5 border-t border-[#DDD8CC] hover:border-[#246CC3] space-y-2 transition-colors"
                >
                  <div className="text-base font-bold text-[#0F2744] group-hover:text-[#246CC3] transition-colors">
                    {rel.name}
                  </div>
                  <div className="text-sm text-[#4B5563] leading-relaxed">{rel.headline}</div>
                </Link>
              ))}
            </div>
          </div>

          {relatedProjects.length > 0 && (
            <div className="pt-10 border-t border-[#E6E2D8]">
              <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744] mb-6">
                See this workflow in a build
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    to={`/projects/${proj.slug}`}
                    onClick={() =>
                      trackEvent('project_open', mod.path, {
                        slug: proj.slug,
                        fromModule: mod.slug,
                      })
                    }
                    className="group bg-white border border-[#E6E2D8] hover:border-[#246CC3] rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all shadow-[0_20px_50px_-20px_rgba(15,39,68,0.08)]"
                  >
                    <div>
                      <div className="text-lg font-bold text-[#0F2744] group-hover:text-[#246CC3] transition-colors">
                        {proj.title}
                      </div>
                      <div className="mt-1 text-xs text-[#6B7280]">
                        {proj.location} · {proj.scale} · {proj.status}
                      </div>
                      <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">{proj.summary}</p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#246CC3]">
                      <span>View Project Story</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <DemoCloseBand />
    </div>
  );
}
