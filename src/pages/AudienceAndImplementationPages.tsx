import { ArrowRight, Check } from 'lucide-react';
import { Link } from '../components/RouterContext';
import { DemoCloseBand } from '../components/SharedSections';
import {
  AnimatedStatNumber,
  ElevationReveal,
  ParallaxDepth,
  ScrollScrubbedTimeline,
  ScrollScrubbedTimelineItem,
  ScrollSplitPanel,
} from '../components/ScrollAnimations';
import {
  IMPLEMENTATION_ROADMAP,
  MODULES,
  PROJECT_CASE_STUDIES,
} from '../data/pbmContent';
import { trackEvent } from '../utils/validation';

const ROADMAP_DAY_WINDOWS: Array<{ leftPct: number; widthPct: number }> = [
  { leftPct: 0, widthPct: 24 },
  { leftPct: 24, widthPct: 33 },
  { leftPct: 57, widthPct: 29 },
  { leftPct: 86, widthPct: 14 },
];

export function WhoWeServePage() {
  const featured = PROJECT_CASE_STUDIES[0];

  const developerModules = MODULES.filter((m) =>
    [
      'business-intelligence',
      'cost-control',
      'document-management',
      'automated-reporting',
      'project-management',
    ].includes(m.slug)
  );
  const contractorModules = MODULES.filter((m) =>
    [
      'task-management-scheduling',
      'procurement',
      'inventory-management',
      'document-management',
      'cost-control',
    ].includes(m.slug)
  );

  const stakeholderPaths = [
    {
      title: 'Finance & Quantity Surveying',
      description:
        'Align expenditure against approved budgets and BOQ codes with line-item drill-downs.',
      cta: 'Explore Cost Control →',
      to: '/platform/cost-control',
    },
    {
      title: 'Executive & Implementation Leads',
      description:
        'Evaluate data readiness, departmental training, and the 21-day Executive Proof of Concept.',
      cta: 'Review Implementation →',
      to: '/implementation',
    },
    {
      title: 'Existing PBM Users',
      description:
        'Access subscriber sign-in links, help channels, and ongoing departmental support.',
      cta: 'Go to Support & Log In →',
      to: '/support',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ElevationReveal className="max-w-3xl space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
              Built for the teams funding, managing, and delivering construction builds.
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[65ch]">
              Real estate developers use PBM for consolidated portfolio risk and cost visibility.
              General contractors and custom builders use it to keep schedules, task owners,
              materials, and site expenditure aligned every day.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-sm font-semibold">
              <a
                href="#developers"
                className="px-4 py-2.5 rounded-md bg-[#0F2744] text-white hover:bg-[#153D6F] transition-colors"
              >
                Real Estate Developers &amp; Owners
              </a>
              <a
                href="#contractors"
                className="px-4 py-2.5 rounded-md border border-[#DDD8CC] bg-white text-[#0F2744] hover:border-[#0F2744] transition-colors"
              >
                General Contractors &amp; Builders
              </a>
            </div>
          </ElevationReveal>
        </div>
      </section>

      {/* Section 1: Real Estate Developers */}
      <section id="developers" className="bg-[#F3F1EC] border-b border-[#E6E2D8] scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ScrollSplitPanel
            mode="converge"
            distance={20}
            showCenterAxis={false}
            left={
              <div className="space-y-5 lg:pr-6">
                <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827] leading-[1.12]">
                  Real Estate Developers &amp; Owners: see progress, spend, and capital risk across
                  every active development.
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed max-w-[60ch]">
                  When multiple developments run concurrently, waiting for end-of-month spreadsheets
                  hides budget drift and milestone slippage until margin is already lost. PBM brings
                  portfolio oversight into one organization-scoped dashboard.
                </p>

                <div className="space-y-1.5 pt-2">
                  <div className="text-sm font-semibold text-[#0F2744]">Key roles served</div>
                  <p className="text-sm text-[#4B5563]">
                    Managing Principals · Development Directors · Finance &amp; Quantity Surveying ·
                    Executive Sponsors
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <div className="text-sm font-semibold text-[#0F2744]">
                    Core developer workflows
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#4B5563]">
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#246CC3] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Review consolidated spend-versus-budget ratios and drill straight into BOQ
                        cost variances.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#246CC3] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Open interactive analytics directly inside PBM without needing a separate
                        Power BI login.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#246CC3] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Receive structured progress and expenditure summaries without manual slide
                        assembly.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-5">
                  <Link
                    to="/book-demo"
                    onClick={() =>
                      trackEvent('demo_start', '/who-we-serve', { audience: 'developers' })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] rounded-md transition-colors"
                  >
                    <span>Book a Developer Demo</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/projects/${featured.slug}`}
                    className="text-sm font-semibold text-[#0F2744] hover:text-[#246CC3]"
                  >
                    View {featured.title} →
                  </Link>
                </div>
              </div>
            }
            right={
              <div className="lg:pl-6 lg:border-l lg:border-[#DDD8CC] space-y-2">
                <div className="text-sm font-semibold text-[#0F2744] pb-3">
                  Primary modules for developers
                </div>
                <div className="divide-y divide-[#DDD8CC] border-t border-[#DDD8CC]">
                  {developerModules.map((mod) => (
                    <Link
                      key={mod.slug}
                      to={mod.path}
                      className="group py-5 flex items-start justify-between gap-4 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="text-base font-bold text-[#0F2744] group-hover:text-[#246CC3] transition-colors">
                          {mod.name}
                        </div>
                        <p className="text-sm text-[#4B5563] leading-relaxed">{mod.headline}</p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#6B7280] group-hover:text-[#246CC3] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            }
          />
        </div>
      </section>

      {/* Section 2: General Contractors & Builders */}
      <section id="contractors" className="bg-[#FAF9F6] border-b border-[#E6E2D8] scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ScrollSplitPanel
            mode="converge"
            distance={20}
            showCenterAxis={false}
            left={
              <div className="space-y-5 lg:pr-6">
                <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827] leading-[1.12]">
                  General Contractors &amp; Builders: coordinate schedules, task ownership,
                  materials, and job costs on site.
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed max-w-[60ch]">
                  Custom homebuilders and general contractors lose margin when missed trade handoffs
                  and unmonitored site stock stall crews. PBM keeps site execution, material
                  thresholds, and cost entries connected in one place.
                </p>

                <div className="space-y-1.5 pt-2">
                  <div className="text-sm font-semibold text-[#0F2744]">Key roles served</div>
                  <p className="text-sm text-[#4B5563]">
                    General Contractors · Custom Homebuilders · Project Managers · Site
                    Superintendents · Procurement &amp; Inventory Leads
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <div className="text-sm font-semibold text-[#0F2744]">
                    Core contractor &amp; builder workflows
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#4B5563]">
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#246CC3] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Track phases, milestones, and overdue tasks down to the responsible owner
                        and due date.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#246CC3] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Receive scheduled low-stock emails scoped strictly to each owner’s assigned
                        materials.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#246CC3] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Keep field cost entries aligned with baseline budgets across active builds.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-5">
                  <Link
                    to="/book-demo"
                    onClick={() =>
                      trackEvent('demo_start', '/who-we-serve', { audience: 'contractors' })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2744] hover:bg-[#153D6F] rounded-md transition-colors"
                  >
                    <span>Book a Contractor Demo</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/platform/tour"
                    className="text-sm font-semibold text-[#246CC3] hover:text-[#0F2744]"
                  >
                    Take the Product Tour →
                  </Link>
                </div>
              </div>
            }
            right={
              <div className="lg:pl-6 lg:border-l lg:border-[#E6E2D8] space-y-2">
                <div className="text-sm font-semibold text-[#0F2744] pb-3">
                  Primary modules for contractors &amp; builders
                </div>
                <div className="divide-y divide-[#E6E2D8] border-t border-[#E6E2D8]">
                  {contractorModules.map((mod) => (
                    <Link
                      key={mod.slug}
                      to={mod.path}
                      className="group py-5 flex items-start justify-between gap-4 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="text-base font-bold text-[#0F2744] group-hover:text-[#246CC3] transition-colors">
                          {mod.name}
                        </div>
                        <p className="text-sm text-[#4B5563] leading-relaxed">{mod.headline}</p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#6B7280] group-hover:text-[#246CC3] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            }
          />
        </div>
      </section>

      {/* Functional Roles Quick Strip */}
      <section className="bg-[#F3F1EC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744] mb-8">
            Additional stakeholder paths
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-[#DDD8CC]">
            {stakeholderPaths.map((path, idx) => (
              <div
                key={path.title}
                className={`space-y-2.5 ${
                  idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                }`}
              >
                <h3 className="text-base font-bold text-[#111827]">{path.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{path.description}</p>
                <Link
                  to={path.to}
                  className="inline-block pt-1 text-sm font-semibold text-[#246CC3] hover:text-[#0F2744]"
                >
                  {path.cta}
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

export function ImplementationPage() {
  const prerequisites = [
    {
      title: 'Project records & active scope',
      detail: 'Agreed initial project list, phases, milestones, and designated project managers.',
    },
    {
      title: 'Approved budgets & BOQs',
      detail: 'Baseline cost categories or Bills of Quantities used to track expenditure variance.',
    },
    {
      title: 'Schedules & task owners',
      detail: 'Active milestone dates and the site or office owners responsible for deliverables.',
    },
    {
      title: 'Inventory items & thresholds',
      detail:
        'Tracked material list, reorder thresholds, and assigned stock owners for scheduled emails.',
    },
    {
      title: 'Stakeholder availability',
      detail:
        'Scheduled participation for discovery, departmental training, acceptance testing, and executive review.',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <ElevationReveal className="lg:col-span-8 space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
                A structured 21-day path to Executive Proof of Concept.
              </h1>
              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[65ch]">
                Delivered by DPAnalytics Solutions LLC, our onboarding guides your organization from
                discovery and data validation through eight-module configuration, departmental
                training, and an executive review of your agreed initial scope, subject to data
                readiness and stakeholder participation. Production go-live follows executive
                approval.
              </p>
              <div className="pt-2">
                <Link
                  to="/book-demo"
                  onClick={() =>
                    trackEvent('demo_start', '/implementation', { placement: 'hero' })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] rounded-md transition-colors"
                >
                  <span>Schedule a Discovery Conversation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </ElevationReveal>

            <div className="lg:col-span-4 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#E6E2D8] lg:pl-8 grid grid-cols-3 gap-4">
              <div>
                <div className="text-3xl font-bold font-mono text-[#0F2744]">
                  <AnimatedStatNumber value={21} />
                </div>
                <div className="text-xs text-[#6B7280] mt-1">Days to POC</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono text-[#0F2744]">
                  <AnimatedStatNumber value={8} />
                </div>
                <div className="text-xs text-[#6B7280] mt-1">Modules</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono text-[#0F2744]">
                  <AnimatedStatNumber value={4} />
                </div>
                <div className="text-xs text-[#6B7280] mt-1">Stages</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Scrubbed 21-Day Roadmap Spine (open unboxed phases along drawn line) */}
      <section className="bg-[#F3F1EC] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Sticky Left Narrative (no overflow-hidden ancestor) */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827]">
                  From discovery to executive review
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed">
                  Each stage builds directly toward validating live project workflows with your own
                  data before wider rollout begins.
                </p>
              </div>

              <div className="pt-5 border-t border-[#DDD8CC] space-y-2.5 text-sm">
                {IMPLEMENTATION_ROADMAP.map((step) => (
                  <div key={step.phase} className="flex items-center justify-between gap-3">
                    <span className="font-medium text-[#0F2744]">{step.title}</span>
                    <span className="font-mono text-xs text-[#6B7280] shrink-0">{step.days}</span>
                  </div>
                ))}
                <p className="pt-3 text-xs text-[#6B7280] leading-relaxed">
                  Subject to baseline data readiness and stakeholder availability for the agreed
                  initial scope.
                </p>
              </div>
            </div>

            {/* Right: Scroll-scrubbed vertical timeline */}
            <div className="lg:col-span-8">
              <ScrollScrubbedTimeline orientation="vertical" theme="light">
                {IMPLEMENTATION_ROADMAP.map((step, idx) => {
                  const windowSpan = ROADMAP_DAY_WINDOWS[idx] ?? { leftPct: 0, widthPct: 25 };
                  const isLast = idx === IMPLEMENTATION_ROADMAP.length - 1;
                  return (
                    <ScrollScrubbedTimelineItem
                      key={step.phase}
                      step={`0${idx + 1}`}
                      index={idx}
                      total={IMPLEMENTATION_ROADMAP.length}
                    >
                      <div
                        className={`space-y-4 ${
                          isLast ? 'pb-2' : 'pb-10 border-b border-[#DDD8CC]'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-xl font-bold tracking-[-0.02em] text-[#111827]">
                            {step.title}
                          </h3>
                          <span className="font-mono text-xs font-semibold text-[#246CC3]">
                            {step.days}
                          </span>
                        </div>

                        <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[62ch]">
                          {step.summary}
                        </p>

                        {/* Quiet 21-day window bar */}
                        <div className="max-w-md space-y-1 pt-1">
                          <div className="relative h-1 w-full rounded-full bg-[#DDD8CC] overflow-hidden">
                            <div
                              style={{
                                left: `${windowSpan.leftPct}%`,
                                width: `${windowSpan.widthPct}%`,
                              }}
                              className="absolute top-0 bottom-0 rounded-full bg-[#0F2744]"
                            />
                          </div>
                        </div>

                        <ul className="pt-2 space-y-2 text-sm text-[#4B5563]">
                          {step.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-2.5">
                              <Check
                                className="w-4 h-4 text-[#246CC3] mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </ScrollScrubbedTimelineItem>
                  );
                })}
              </ScrollScrubbedTimeline>
            </div>
          </div>
        </div>
      </section>

      {/* Data Readiness Prerequisites */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827]">
                What helps your team stay on the 21-day schedule
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                The 21-day path to Executive Proof of Concept depends on preparing baseline inputs
                for the agreed initial scope and confirming departmental training participants
                early.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E6E2D8] border-t border-b border-[#E6E2D8]">
              {prerequisites.map((req) => (
                <div key={req.title} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-5 font-semibold text-sm text-[#0F2744]">
                    {req.title}
                  </div>
                  <div className="sm:col-span-7 text-sm text-[#4B5563] leading-relaxed">
                    {req.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Go-Live, Rollout, Support & Implementation Experience */}
      <section className="bg-[#F3F1EC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
          <ScrollSplitPanel
            mode="converge"
            distance={18}
            showCenterAxis={false}
            left={
              <div className="space-y-3 lg:pr-6">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744]">
                  Production Go-Live &amp; Rollout
                </h2>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[58ch]">
                  Once leadership approves the Executive Proof of Concept, DPAnalytics Solutions
                  LLC transitions your configured workspace into production, onboarding additional
                  active builds, verifying role permissions, and confirming reporting cadences.
                </p>
              </div>
            }
            right={
              <div className="space-y-3 lg:pl-6 lg:border-l lg:border-[#DDD8CC]">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744]">
                  Ongoing Departmental Support
                </h2>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[58ch]">
                  Post-launch assistance covers operational support, refresher sessions for new site
                  managers or quantity surveyors, and structured environment advisory under your
                  agreed subscription and implementation scope.
                </p>
              </div>
            }
          />

          {/* Implementation Experience Proof (one clean solid architectural navy block) */}
          <ParallaxDepth speed={12} scaleRange={[0.99, 1.008]}>
            <div className="bg-[#0F2744] text-white rounded-2xl p-8 sm:p-12 shadow-[0_24px_60px_-20px_rgba(15,39,68,0.28)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
                    Periwinkle Empire Implementation Engagement
                  </h2>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-[60ch]">
                    DPAnalytics Solutions LLC structured full eight-module configuration, data
                    alignment, and role-based departmental training for Periwinkle
                    Empire, demonstrating how multi-department real estate development teams
                    standardize project tracking, expenditure visibility, inventory thresholds, and
                    executive reporting.
                  </p>
                </div>
                <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8 space-y-3 text-sm">
                  <div className="font-semibold text-white">Engagement focus areas</div>
                  <ul className="space-y-2.5 text-slate-200 text-sm leading-relaxed">
                    <li>Eight-module PBM configuration aligned to development workflows</li>
                    <li>
                      Structured departmental training across project, cost, and operations roles
                    </li>
                    <li>Executive review readiness before broader organizational rollout</li>
                  </ul>
                </div>
              </div>
            </div>
          </ParallaxDepth>
        </div>
      </section>

      <DemoCloseBand
        heading="Plan your 21-day Executive Proof of Concept."
        body="Discuss your active project count, existing spreadsheets or BOQs, and target timeline with DPAnalytics Solutions LLC."
      />
    </div>
  );
}
