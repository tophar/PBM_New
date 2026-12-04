import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Link } from '../components/RouterContext';
import { TrustedByStrip } from '../components/TrustedByStrip';
import { HeroBuildEvolution } from '../components/visuals/HeroBuildEvolution';
import { DecisionStageVisual } from '../components/visuals/HomeHeroVignettes';
import {
  AnimatedStatNumber,
  PBM_EASE,
  ScrollScrubbedTimeline,
  ScrollScrubbedTimelineItem,
  ScrollSplitPanel,
  StickyScrollShowcase,
  type StickyScrollItem,
} from '../components/ScrollAnimations';
import { DemoCloseBand } from '../components/SharedSections';
import {
  IMPLEMENTATION_ROADMAP,
  MODULES,
  PROJECT_CASE_STUDIES,
  type ProjectCaseStudy,
} from '../data/pbmContent';
import { trackEvent } from '../utils/validation';

function useIsDesktop(breakpointPx = 1024): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return window.matchMedia(`(min-width: ${breakpointPx}px)`).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia(`(min-width: ${breakpointPx}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpointPx]);

  return isDesktop;
}

type DecisionIndex = 0 | 1 | 2;

function ProjectEditorialSpread({ project }: { project: ProjectCaseStudy }) {
  const scaleMeta = project.stories
    ? `${project.scale} · ${project.stories}`
    : project.scale;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
      {/* Architectural Exterior Frame */}
      <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#E6E2D8] bg-[#F3F1EC] h-[280px] sm:h-[380px] lg:h-[min(460px,52vh)]">
        <img
          src={project.heroImage.src}
          alt={project.heroImage.alt}
          loading="lazy"
          style={{ objectPosition: project.heroObjectPosition ?? '50% 40%' }}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Project Identity, Structured Metadata & CTA */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
        <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827] leading-tight">
          {project.title}
        </h3>

        <dl className="py-4 border-y border-[#E6E2D8] grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
          <div>
            <dt className="text-xs text-[#6B7280]">Location</dt>
            <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#111827]">
              <MapPin
                className="w-4 h-4 text-[#246CC3] shrink-0"
                aria-hidden="true"
              />
              <span>{project.location}</span>
            </dd>
          </div>

          <div>
            <dt className="text-xs text-[#6B7280]">Building Type</dt>
            <dd className="mt-1 font-semibold text-[#111827]">
              {project.buildType}
            </dd>
          </div>

          <div>
            <dt className="text-xs text-[#6B7280]">Construction Company</dt>
            <dd className="mt-1 font-semibold text-[#0F2744]">
              {project.constructionCompany}
            </dd>
          </div>

          <div>
            <dt className="text-xs text-[#6B7280]">
              {project.scaleLabel ?? 'Status & Scale'}
            </dt>
            <dd className="mt-1 font-semibold text-[#111827]">
              {project.status}
              <span className="block font-mono tabular-nums text-xs font-normal text-[#4B5563] mt-0.5">
                {scaleMeta}
              </span>
            </dd>
          </div>
        </dl>

        <p className="text-sm sm:text-base text-[#374151] leading-relaxed line-clamp-3">
          {project.pbmWorkflow.whatTeamSaw}
        </p>

        <div className="pt-1 flex flex-wrap items-center gap-4">
          <Link
            to={`/projects/${project.slug}`}
            onClick={() =>
              trackEvent('project_open', '/', { slug: project.slug })
            }
            className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2744] hover:bg-[#153D6F] rounded-lg transition-colors whitespace-nowrap"
          >
            <span>View Project</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function HomePage() {
  const prefersReduced = Boolean(useReducedMotion());
  const isDesktop = useIsDesktop(1024);
  const useHorizontalProjects = isDesktop && !prefersReduced;

  // ---------------------------------------------------------------------------
  // Centerpiece 3: Pinned Horizontal Scroll Projects Showcase
  // ---------------------------------------------------------------------------
  const projectsRunwayRef = useRef<HTMLElement>(null);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  const { scrollYProgress: projectsScrollProgress } = useScroll({
    target: projectsRunwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProjectsProgress = useSpring(projectsScrollProgress, {
    stiffness: 135,
    damping: 28,
    mass: 0.35,
  });

  // Hold briefly on McCulloch Circle (0..12%), glide smoothly left-to-right
  // into Atlantis Tower (12%..88%), and settle cleanly before resuming vertical scroll.
  const projectsX = useTransform(
    smoothProjectsProgress,
    [0.12, 0.88],
    ['0%', '-50%']
  );
  const projectsProgressScaleX = useTransform(
    smoothProjectsProgress,
    [0.12, 0.88],
    [0.08, 1]
  );

  useMotionValueEvent(smoothProjectsProgress, 'change', (latest) => {
    const nextIdx = latest >= 0.5 ? 1 : 0;
    setActiveProjectIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const handleJumpToProject = (idx: number) => {
    const runway = projectsRunwayRef.current;
    if (!runway) return;
    const rect = runway.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
    const targetProgress = idx === 0 ? 0.04 : 0.96;
    window.scrollTo({
      top: runwayTop + scrollable * targetProgress,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  // ---------------------------------------------------------------------------
  // Centerpiece 2: Pinned Scroll-Driven "Three Decisions" Morph Stage
  // ---------------------------------------------------------------------------
  const [activeDecision, setActiveDecision] = useState<DecisionIndex>(0);
  const decisionStepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!isDesktop) return;

    const updateActiveDecision = () => {
      const targetY = window.innerHeight * 0.44;
      let closestIdx: DecisionIndex = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      decisionStepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - targetY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx as DecisionIndex;
        }
      });

      setActiveDecision(closestIdx);
    };

    updateActiveDecision();
    window.addEventListener('scroll', updateActiveDecision, { passive: true });
    window.addEventListener('resize', updateActiveDecision, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveDecision);
      window.removeEventListener('resize', updateActiveDecision);
    };
  }, [isDesktop]);

  const handleSelectDecision = (idx: DecisionIndex) => {
    setActiveDecision(idx);
    if (isDesktop) {
      const el = decisionStepRefs.current[idx];
      if (el) {
        el.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    }
  };

  const threeDecisions = [
    {
      id: 'budget',
      shortLabel: 'Budget changes',
      title: 'Investigate budget changes.',
      body: 'Compare expenditure with budget and open the BOQ cost line behind a variance before overruns compound across trade packages.',
      actionLabel: 'Explore Cost Control',
      to: '/platform/cost-control',
    },
    {
      id: 'tasks',
      shortLabel: 'Overdue work',
      title: 'Follow up on overdue work.',
      body: 'See which tasks are behind schedule across every build, which milestone is impacted, and who owns the next step.',
      actionLabel: 'Explore Task Management',
      to: '/platform/task-management-scheduling',
    },
    {
      id: 'inventory',
      shortLabel: 'Material stock',
      title: 'Know what to reorder.',
      body: 'Receive scheduled emails for assigned material items that drop below configured stock thresholds on refreshed site data.',
      actionLabel: 'Explore Inventory Management',
      to: '/platform/inventory-management',
    },
  ];

  // ---------------------------------------------------------------------------
  // Section 4: Platform Six Modules — Hairline Editorial List
  // ---------------------------------------------------------------------------
  const moduleShowcaseItems: StickyScrollItem[] = useMemo(
    () =>
      MODULES.map((mod) => ({
        id: mod.slug,
        step: mod.index,
        title: mod.name,
        description: `${mod.workLabel}.`,
        content: (
          <Link
            to={mod.path}
            className="group relative block py-7 sm:py-8 pl-5 -ml-px transition-colors"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-7 bottom-7 w-[2px] rounded-full bg-transparent [[data-active=true]_&]:bg-[#246CC3] group-hover:bg-[#0F2744]/40 transition-colors duration-300"
            />
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#111827] [[data-active=true]_&]:text-[#0F2744] group-hover:text-[#246CC3] transition-colors">
                {mod.name}
              </h3>
              <ArrowRight
                className="w-4 h-4 mt-1.5 shrink-0 text-[#6B7280] [[data-active=true]_&]:text-[#246CC3] group-hover:text-[#246CC3] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[56ch]">
              {mod.workLabel}.
            </p>
          </Link>
        ),
      })),
    []
  );

  return (
    <div className="bg-[#FAF9F6] text-[#111827]">
      {/* =================================================================== */}
      {/* 1. Centerpiece 1: Full-Bleed Editorial Hero + Expanding Photo Stage */}
      {/* =================================================================== */}
      <section className="relative overflow-x-clip bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-22 pb-16 sm:pb-24">
          {/* Editorial Headline & Actions */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.94, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: PBM_EASE }}
            className="max-w-[980px]"
          >
            <h1
              className="font-bold tracking-[-0.035em] text-[#111827] leading-[1.04]"
              style={{ fontSize: 'clamp(2.6rem, 4.8vw, 4.4rem)' }}
            >
              Know what needs attention across your construction projects.
            </h1>

            <div className="mt-8 sm:mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-7 lg:gap-12">
              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[50ch]">
                See where spending is drifting from budget, which tasks are overdue, and what
                materials are running low—brought into one place while there’s time to act.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <Link
                  to="/book-demo"
                  onClick={() => trackEvent('demo_start', '/', { placement: 'hero' })}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#246CC3] hover:bg-[#1D5AA3] rounded-lg shadow-[0_8px_20px_-8px_rgba(36,108,195,0.5)] transition-all whitespace-nowrap"
                >
                  <span>Book a Demo</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/platform/tour"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#0F2744] bg-white border border-[#DDD8CC] hover:border-[#0F2744] hover:bg-[#F3F1EC]/60 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Take the Product Tour</span>
                </Link>
              </div>
            </div>

            <p className="mt-7 text-xs text-[#6B7280] leading-relaxed">
              Built for real estate developers, general contractors, and custom builders —
              delivered and supported by DPAnalytics Solutions LLC.
            </p>
          </motion.div>

          {/* Anime.js Scroll-Scrubbed Construction Evolution Stage */}
          <HeroBuildEvolution />
        </div>
      </section>

      {/* Trusted By — Seamless Left-to-Right Editorial Client Logo Strip */}
      <TrustedByStrip />

      {/* =================================================================== */}
      {/* 2. Centerpiece 2: Pinned Scroll-Driven "Three Decisions" Morph Stage */}
      {/* Note: No overflow-hidden ancestor so lg:sticky works reliably       */}
      {/* =================================================================== */}
      <section className="relative overflow-x-clip bg-[#F3F1EC] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0F2744] leading-[1.08]">
              Three decisions your team can make sooner.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[54ch]">
              PBM connects daily site records with executive visibility so owners, finance leads,
              and superintendents act on live figures instead of end-of-month surprises.
            </p>
          </div>

          {/* Mobile / Tablet Interactive Selector + Morphing Visual */}
          <div className="lg:hidden space-y-6">
            <div
              role="tablist"
              aria-label="Three construction decisions"
              className="flex flex-wrap gap-2"
            >
              {threeDecisions.map((item, idx) => {
                const isSelected = activeDecision === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectDecision(idx as DecisionIndex)}
                    className={`px-4 py-2 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0F2744] text-white border-[#0F2744]'
                        : 'bg-white text-[#4B5563] border-[#DDD8CC] hover:border-[#0F2744]'
                    }`}
                  >
                    {item.shortLabel}
                  </button>
                );
              })}
            </div>

            <DecisionStageVisual activeIndex={activeDecision} />

            <div className="pt-2 space-y-3">
              <h3 className="text-xl font-bold tracking-[-0.02em] text-[#111827]">
                {threeDecisions[activeDecision].title}
              </h3>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                {threeDecisions[activeDecision].body}
              </p>
              <Link
                to={threeDecisions[activeDecision].to}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#246CC3] hover:text-[#0F2744] transition-colors"
              >
                <span>{threeDecisions[activeDecision].actionLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Desktop Pinned Scroll-Driven Morph Stage */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 divide-y divide-[#E6E2D8]">
              {threeDecisions.map((item, idx) => {
                const isActive = activeDecision === idx;
                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      decisionStepRefs.current[idx] = el;
                    }}
                    data-decision-active={isActive ? 'true' : 'false'}
                    className="min-h-[280px] flex flex-col justify-center py-10 first:pt-4 last:pb-12"
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectDecision(idx as DecisionIndex)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`group relative text-left pl-6 transition-opacity duration-300 cursor-pointer focus-visible:rounded-md ${
                        isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-1 bottom-1 w-[2.5px] rounded-full transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#246CC3]'
                            : 'bg-[#DDD8CC] group-hover:bg-[#0F2744]/40'
                        }`}
                      />
                      <h3
                        className={`text-2xl font-bold tracking-[-0.025em] transition-colors duration-300 ${
                          isActive ? 'text-[#0F2744]' : 'text-[#111827]'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-3 text-base text-[#4B5563] leading-relaxed max-w-[44ch]">
                        {item.body}
                      </p>
                    </button>

                    <div className="mt-5 pl-6">
                      <Link
                        to={item.to}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#246CC3] hover:text-[#0F2744] transition-colors"
                      >
                        <span>{item.actionLabel}</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-7 lg:sticky lg:top-28 lg:self-start">
              <DecisionStageVisual activeIndex={activeDecision} />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. Projects Constructed Using PBM — Pinned Horizontal Scroll        */}
      {/* Note: Zero overflow-hidden ancestors so lg:sticky works cleanly     */}
      {/* =================================================================== */}
      <section
        ref={projectsRunwayRef}
        data-testid="projects-showcase-section"
        className={`relative bg-[#FAF9F6] border-b border-[#E6E2D8] ${
          useHorizontalProjects ? 'lg:h-[225vh]' : ''
        }`}
      >
        {useHorizontalProjects ? (
          <div className="lg:sticky lg:top-[72px] lg:h-[calc(100vh-72px)] lg:flex lg:flex-col lg:justify-center lg:overflow-hidden">
            <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
              {/* Top Bar: Heading + Interactive Project Switcher + Counter */}
              <div className="flex flex-wrap items-end justify-between gap-6 mb-7">
                <div className="max-w-xl">
                  <h2 className="text-3xl xl:text-4xl font-bold tracking-[-0.03em] text-[#111827] leading-[1.08]">
                    Projects built with PBM.
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                    Real developments managed from structural framing to handover inside Personal
                    Build Manager.
                  </p>
                </div>

                <div className="flex items-center gap-5 shrink-0">
                  <div
                    role="tablist"
                    aria-label="Featured PBM projects"
                    className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F3F1EC] border border-[#E6E2D8]"
                  >
                    {PROJECT_CASE_STUDIES.map((proj, idx) => {
                      const isActive = activeProjectIdx === idx;
                      return (
                        <button
                          key={proj.slug}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleJumpToProject(idx)}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            isActive
                              ? 'bg-[#0F2744] text-white'
                              : 'text-[#4B5563] hover:text-[#111827]'
                          }`}
                        >
                          {proj.title}
                        </button>
                      );
                    })}
                  </div>

                  <span
                    data-testid="projects-slide-counter"
                    className="font-mono text-xs tabular-nums text-[#4B5563] font-medium"
                  >
                    {String(activeProjectIdx + 1).padStart(2, '0')} /{' '}
                    {String(PROJECT_CASE_STUDIES.length).padStart(2, '0')}
                  </span>

                  <Link
                    to="/projects"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2744] hover:text-[#246CC3] transition-colors whitespace-nowrap"
                  >
                    <span>Explore All Projects</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              {/* Side-by-Side Horizontal Scroll Track (Project 1 -> Project 2) */}
              <div className="overflow-hidden -mx-2">
                <motion.div
                  data-testid="projects-horizontal-track"
                  style={{ x: projectsX, willChange: 'transform' }}
                  className="flex w-[200%]"
                >
                  {PROJECT_CASE_STUDIES.map((proj) => (
                    <div key={proj.slug} className="w-1/2 shrink-0 px-2">
                      <ProjectEditorialSpread project={proj} />
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Whisper-Quiet Scroll Progress Hairline */}
              <div
                aria-hidden="true"
                className="mt-7 h-[2px] w-full bg-[#E6E2D8] rounded-full overflow-hidden"
              >
                <motion.div
                  style={{
                    scaleX: projectsProgressScaleX,
                    transformOrigin: '0% 50%',
                  }}
                  className="h-full w-full bg-[#246CC3]"
                />
              </div>
            </div>
          </div>
        ) : (
          /* Mobile & Reduced-Motion Static Stacked Showcase */
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111827] leading-[1.08]">
                  Projects built with PBM.
                </h2>
                <p className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[54ch]">
                  Real developments constructed and managed from structural framing to handover
                  inside Personal Build Manager.
                </p>
              </div>

              <Link
                to="/projects"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2744] hover:text-[#246CC3] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore All Projects</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div
              data-testid="projects-stacked-list"
              className="space-y-14 divide-y divide-[#E6E2D8]"
            >
              {PROJECT_CASE_STUDIES.map((proj, idx) => (
                <div key={proj.slug} className={idx > 0 ? 'pt-14' : ''}>
                  <ProjectEditorialSpread project={proj} />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* =================================================================== */}
      {/* 4. Platform Six Modules — Sticky Left Heading + Hairline List       */}
      {/* =================================================================== */}
      <section className="relative bg-[#F3F1EC] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <StickyScrollShowcase
            items={moduleShowcaseItems}
            stickyColClassName="lg:col-span-5"
            scrollColClassName="lg:col-span-7 !space-y-0 divide-y divide-[#E6E2D8] border-y border-[#E6E2D8]"
            stickyTopClassName="lg:top-28"
            showStepCounter={false}
            renderSticky={(_activeIndex, _activeItem, progress) => (
              <div className="space-y-6">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111827] leading-[1.1]">
                  From project setup to portfolio reporting.
                </h2>

                <p className="text-base text-[#4B5563] leading-relaxed max-w-[44ch]">
                  Six connected modules built around a single project record so schedules,
                  materials, expenditure, and analytics stay aligned.
                </p>

                <div
                  aria-hidden="true"
                  className="hidden lg:block h-[1.5px] w-36 bg-[#DDD8CC] rounded-full overflow-hidden"
                >
                  <motion.div
                    style={{
                      scaleX: prefersReduced ? 1 : progress,
                      transformOrigin: '0% 50%',
                    }}
                    className="h-full w-full bg-[#246CC3]"
                  />
                </div>

                <div className="pt-1">
                  <Link
                    to="/platform"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F2744] hover:text-[#246CC3] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Platform Overview</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            )}
          />
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. Who We Serve — High-Contrast Architectural Split                 */}
      {/* =================================================================== */}
      <section className="relative bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111827]">
              See how PBM fits your team.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[56ch]">
              Clear portfolio visibility for capital owners and disciplined daily execution for
              site teams.
            </p>
          </div>

          <ScrollSplitPanel
            mode="converge"
            distance={18}
            showCenterAxis={false}
            leftClassName="flex"
            rightClassName="flex"
            left={
              <div className="w-full bg-[#0F2744] text-white rounded-2xl p-9 sm:p-11 lg:p-12 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.025em] leading-snug">
                    Real Estate Developers &amp; Owners
                  </h3>
                  <p className="text-base text-slate-200 leading-relaxed max-w-[48ch]">
                    Review progress, spend-versus-budget ratios, and schedule exceptions across
                    every development from one organization-scoped dashboard—without needing a
                    separate Power BI login.
                  </p>
                </div>

                <div className="mt-10 pt-6 border-t border-white/15">
                  <Link
                    to="/who-we-serve"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-200 transition-colors"
                  >
                    <span>Explore Developer Workflows</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            }
            right={
              <div className="w-full bg-[#F3F1EC] border border-[#E6E2D8] rounded-2xl p-9 sm:p-11 lg:p-12 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.025em] text-[#111827] leading-snug">
                    General Contractors &amp; Custom Builders
                  </h3>
                  <p className="text-base text-[#4B5563] leading-relaxed max-w-[48ch]">
                    Keep schedules, named task owners, material stock thresholds, and BOQ cost
                    codes connected so superintendents resolve site bottlenecks before crews stall.
                  </p>
                </div>

                <div className="mt-10 pt-6 border-t border-[#E6E2D8]">
                  <Link
                    to="/who-we-serve"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F2744] hover:text-[#246CC3] transition-colors"
                  >
                    <span>Explore Contractor &amp; Builder Workflows</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            }
          />
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. Centerpiece 3B: Scrubbed 21-Day Implementation Progression       */}
      {/* Note: No overflow-hidden ancestor so left column stays sticky on lg */}
      {/* =================================================================== */}
      <section className="relative bg-[#F3F1EC] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-7">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111827] leading-[1.1]">
                  A structured path from discovery to executive review.
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed">
                  DPAnalytics Solutions LLC guides your team through a 21-day roadmap to an
                  Executive Proof of Concept—grounded in Arinze Charles Chidolue’s completed
                  residential construction portfolio.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 py-6 border-y border-[#E6E2D8]">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0F2744]">
                    <AnimatedStatNumber value={21} />
                  </div>
                  <div className="text-xs text-[#6B7280] mt-1">Days to POC</div>
                </div>
                <div className="border-l border-[#E6E2D8] pl-4">
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0F2744]">
                    <AnimatedStatNumber value={37} />
                  </div>
                  <div className="text-xs text-[#6B7280] mt-1">Completed Units</div>
                </div>
                <div className="border-l border-[#E6E2D8] pl-4">
                  <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0F2744]">
                    <AnimatedStatNumber value={12} />
                  </div>
                  <div className="text-xs text-[#6B7280] mt-1">Developments</div>
                </div>
              </div>

              <div>
                <Link
                  to="/implementation"
                  className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F2744] hover:bg-[#153D6F] rounded-lg transition-colors"
                >
                  <span>Review the 21-Day Implementation Roadmap</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ScrollScrubbedTimeline orientation="vertical" theme="light">
                {IMPLEMENTATION_ROADMAP.map((step, idx) => (
                  <ScrollScrubbedTimelineItem
                    key={step.phase}
                    step={String(idx + 1).padStart(2, '0')}
                    index={idx}
                    total={IMPLEMENTATION_ROADMAP.length}
                  >
                    <div
                      className={`pb-9 ${
                        idx < IMPLEMENTATION_ROADMAP.length - 1
                          ? 'border-b border-[#E6E2D8]'
                          : 'pb-0'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#0F2744]">
                          {step.title}
                        </h3>
                        <span className="font-mono text-xs text-[#6B7280] tabular-nums shrink-0">
                          {step.days}
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[56ch]">
                        {step.summary}
                      </p>
                    </div>
                  </ScrollScrubbedTimelineItem>
                ))}
              </ScrollScrubbedTimeline>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. Demo Close Section                                               */}
      {/* =================================================================== */}
      <DemoCloseBand
        heading="See PBM with your project priorities in mind."
        body="In a live walkthrough, review the workflows that matter most to your team—from budget variance drill-downs to scheduled low-stock alerts and executive reporting."
        secondaryLink={{ label: 'Take the Product Tour', to: '/platform/tour' }}
      />
    </div>
  );
}
