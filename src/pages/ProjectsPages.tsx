import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { Link } from '../components/RouterContext';
import { SafeImage } from '../components/SafeImage';
import { CostVarianceVisual } from '../components/ProductVisuals';
import { DemoCloseBand } from '../components/SharedSections';
import {
  AnimatedStatNumber,
  AperturePhotoReveal,
  ElevationReveal,
  ParallaxDepth,
  PBM_EASE,
  PBM_SPRING,
  ScrollSplitPanel,
} from '../components/ScrollAnimations';
import { MODULES, PROJECT_CASE_STUDIES, type ProjectCaseStudy } from '../data/pbmContent';
import { trackEvent } from '../utils/validation';

function getHeroObjectPositionClass(project: ProjectCaseStudy): string {
  if (project.heroObjectPosition === '50% 40%') {
    return 'object-[50%_40%]';
  }
  return 'object-[50%_38%]';
}

function formatScaleSubline(project: ProjectCaseStudy): string {
  return project.stories ? `${project.scale} · ${project.stories}` : project.scale;
}

export function ProjectsIndexPage() {
  return (
    <div>
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ElevationReveal className="max-w-3xl space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
              Projects built with PBM.
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[65ch]">
              Explore how Personal Build Manager aligns structural phases, budgets, task ownership,
              and material controls across completed custom residences and ongoing multi-tower
              developments.
            </p>
          </ElevationReveal>

          {/* All Projects Editorial List (pure photography + unboxed typography) */}
          <div className="mt-14 divide-y divide-[#E6E2D8] border-t border-[#E6E2D8]">
            {PROJECT_CASE_STUDIES.map((project, idx) => (
              <article
                key={project.slug}
                className="py-12 sm:py-16 first:pt-12 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
              >
                <div className="lg:col-span-7">
                  <AperturePhotoReveal
                    src={project.heroImage.src}
                    alt={project.heroImage.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    aspectClassName="aspect-[3/2] w-full"
                    imageClassName={`w-full h-full object-cover ${getHeroObjectPositionClass(project)}`}
                    parallaxPercent={3}
                  />
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                  <div className="space-y-5">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827] leading-tight">
                      {project.title}
                    </h2>

                    <dl className="py-5 border-y border-[#E6E2D8] grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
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
                        <dd className="mt-1 font-semibold text-[#111827]">{project.buildType}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#6B7280]">Construction Company</dt>
                        <dd className="mt-1 font-semibold text-[#0F2744]">
                          {project.constructionCompany}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#6B7280]">
                          {project.scaleLabel ?? 'Completion & Scale'}
                        </dt>
                        <dd className="mt-1 font-semibold text-[#111827]">
                          {project.status}
                          <span className="block font-mono tabular-nums text-xs font-normal text-[#4B5563] mt-0.5">
                            {formatScaleSubline(project)}
                          </span>
                        </dd>
                      </div>
                    </dl>

                    <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="pt-4 border-t border-[#E6E2D8] space-y-1.5 text-sm">
                      <div className="font-semibold text-[#0F2744]">Workflow spotlight</div>
                      <p className="text-[#4B5563] leading-relaxed">
                        {project.pbmWorkflow.whatTeamSaw}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      to={`/projects/${project.slug}`}
                      onClick={() =>
                        trackEvent('project_open', '/projects', { slug: project.slug })
                      }
                      className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F2744] hover:bg-[#153D6F] rounded-lg transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Wider Construction Portfolio Context */}
      <section className="bg-[#F3F1EC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ScrollSplitPanel
            mode="converge"
            distance={18}
            showCenterAxis={false}
            left={
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F2744]">
                  Built on multi-development construction experience
                </h2>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-[60ch]">
                  Alongside our featured custom home and multi-tower residential engagements,
                  Personal Build Manager reflects years of field execution across Arinze Charles
                  Chidolue’s completed construction portfolio, encompassing 37 units delivered across
                  12 residential developments, and enterprise implementation engagements managed by
                  DPAnalytics Solutions LLC.
                </p>
              </div>
            }
            right={
              <div className="lg:pl-10 lg:border-l lg:border-[#DDD8CC] space-y-6">
                <div className="grid grid-cols-2 gap-6 font-mono tabular-nums">
                  <div>
                    <div className="text-3xl sm:text-4xl font-bold text-[#0F2744]">
                      <AnimatedStatNumber value={37} suffix=" Units" />
                    </div>
                    <div className="text-xs font-sans text-[#4B5563] mt-1">
                      Arinze Chidolue completed portfolio
                    </div>
                  </div>
                  <div className="border-l border-[#DDD8CC] pl-6">
                    <div className="text-3xl sm:text-4xl font-bold text-[#0F2744]">
                      <AnimatedStatNumber value={12} suffix=" Builds" />
                    </div>
                    <div className="text-xs font-sans text-[#4B5563] mt-1">
                      Completed developments
                    </div>
                  </div>
                </div>
                <div className="pt-5 border-t border-[#DDD8CC] flex flex-wrap gap-6 text-sm font-semibold">
                  <Link to="/implementation" className="text-[#246CC3] hover:text-[#0F2744]">
                    Implementation Experience →
                  </Link>
                  <Link to="/company" className="text-[#0F2744] hover:text-[#246CC3]">
                    About the Team →
                  </Link>
                </div>
              </div>
            }
          />
        </div>
      </section>

      <DemoCloseBand
        heading="Want to see how PBM structures projects like yours?"
        body="Share your active build types during a live walkthrough and review how phases, budgets, schedules, and materials connect."
      />
    </div>
  );
}

export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = PROJECT_CASE_STUDIES.find((p) => p.slug === slug);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const chronologicalGallery = useMemo(() => {
    if (!project) return [];
    return [...project.gallery].sort((a, b) => a.stage.localeCompare(b.stage));
  }, [project]);

  useEffect(() => {
    setGalleryIndex(0);
  }, [slug]);

  if (!project) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#0F2744]">Project not found</h1>
        <Link to="/projects" className="text-sm font-semibold text-[#246CC3]">
          Return to Projects
        </Link>
      </div>
    );
  }

  const activePhoto = chronologicalGallery[galleryIndex] ?? project.gallery[0];
  const linkedModules = MODULES.filter((m) => project.linkedModuleSlugs.includes(m.slug));
  const isInternalReference = project.referenceLink.url.startsWith('/');

  const handlePrev = () => {
    setGalleryIndex((prev) => (prev === 0 ? chronologicalGallery.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setGalleryIndex((prev) => (prev === chronologicalGallery.length - 1 ? 0 : prev + 1));
  };

  const thumbnailGridClass =
    chronologicalGallery.length <= 2
      ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl'
      : chronologicalGallery.length === 3
        ? 'grid-cols-1 sm:grid-cols-3'
        : chronologicalGallery.length === 4
          ? 'grid-cols-2 lg:grid-cols-4'
          : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5';

  const stageNamesSummary = chronologicalGallery
    .map((photo) => photo.stage.replace(/^\d+\.\s*/, ''))
    .join(', ');

  const workflowStages = [
    {
      title: 'What the team saw',
      body: project.pbmWorkflow.whatTeamSaw,
    },
    {
      title: 'Who took action',
      body: project.pbmWorkflow.whoActed,
    },
    {
      title: 'What happened next',
      body: project.pbmWorkflow.whatHappenedNext,
    },
  ];

  return (
    <div>
      {/* 1. Exterior Hero */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24 space-y-10">
          <ElevationReveal className="max-w-3xl space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-[#111827] leading-[1.08] text-balance">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-[65ch]">
              {project.summary}
            </p>
          </ElevationReveal>

          <AperturePhotoReveal
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            loading="eager"
            caption={project.heroImage.caption}
            aspectClassName="aspect-[3/2] lg:aspect-auto lg:h-[620px] w-full"
            imageClassName={`w-full h-full object-cover ${getHeroObjectPositionClass(project)}`}
            parallaxPercent={3}
          />

          {/* 2. Flat Hairline Facts Strip (2 cols mobile, 4 cols desktop) */}
          <div className="pt-8 border-t border-[#E6E2D8] space-y-6">
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <dt className="text-xs text-[#6B7280]">Location</dt>
                <dd className="mt-1.5 inline-flex items-center gap-1.5 text-base font-bold text-[#0F2744]">
                  <MapPin
                    className="w-4 h-4 text-[#246CC3] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{project.location}</span>
                </dd>
              </div>
              <div className="lg:border-l lg:border-[#E6E2D8] lg:pl-6">
                <dt className="text-xs text-[#6B7280]">Building Type</dt>
                <dd className="mt-1.5 text-base font-bold text-[#0F2744]">{project.buildType}</dd>
              </div>
              <div className="lg:border-l lg:border-[#E6E2D8] lg:pl-6">
                <dt className="text-xs text-[#6B7280]">Construction Company</dt>
                <dd className="mt-1.5 text-base font-bold text-[#0F2744]">
                  {project.constructionCompany}
                </dd>
              </div>
              <div className="lg:border-l lg:border-[#E6E2D8] lg:pl-6">
                <dt className="text-xs text-[#6B7280]">
                  {project.scaleLabel ?? 'Completion & Scale'}
                </dt>
                <dd className="mt-1.5 text-base font-bold text-[#0F2744]">
                  {project.status}
                  <span className="block font-mono tabular-nums text-xs font-normal text-[#4B5563] mt-0.5">
                    {formatScaleSubline(project)}
                  </span>
                </dd>
              </div>
            </dl>
            <div className="pt-5 border-t border-[#E6E2D8] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4B5563]">
              <div>
                Delivery Scope: <strong className="text-[#111827]">{project.duration}</strong> ·
                Project Manager / Credit:{' '}
                <strong className="text-[#111827]">{project.projectManager}</strong> · Attribution:{' '}
                <strong className="text-[#111827]">{project.portfolioCredit}</strong>
              </div>
              {isInternalReference ? (
                <Link
                  to={project.referenceLink.url}
                  className="inline-flex items-center gap-1 font-semibold text-[#246CC3] hover:text-[#0F2744]"
                >
                  <span>{project.referenceLink.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <a
                  href={project.referenceLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#246CC3] hover:text-[#0F2744]"
                >
                  <span>{project.referenceLink.label}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Build Context & Operational Challenge */}
      <section className="bg-[#F3F1EC] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <ScrollSplitPanel
            mode="converge"
            distance={18}
            showCenterAxis={false}
            left={
              <div className="space-y-3 lg:pr-6">
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0F2744]">
                  The build context
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed max-w-[60ch]">
                  {project.buildContext}
                </p>
              </div>
            }
            right={
              <div className="space-y-3 lg:pl-6 lg:border-l lg:border-[#DDD8CC]">
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0F2744]">
                  What the team needed to control
                </h2>
                <p className="text-base text-[#4B5563] leading-relaxed max-w-[60ch]">
                  {project.challenge}
                </p>
              </div>
            }
          />
        </div>
      </section>

      {/* 4. Keyboard-Accessible Project Photography Gallery */}
      <section className="bg-[#FAF9F6] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827]">
                Inside and around {project.title}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Explore {chronologicalGallery.length} architectural views of {project.title}:{' '}
                {stageNamesSummary}.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous project photograph"
                onClick={handlePrev}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DDD8CC] bg-white text-[#4B5563] hover:border-[#0F2744] hover:text-[#0F2744] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-mono tabular-nums text-[#4B5563] px-2">
                {String(galleryIndex + 1).padStart(2, '0')} /{' '}
                {String(chronologicalGallery.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="Next project photograph"
                onClick={handleNext}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DDD8CC] bg-white text-[#4B5563] hover:border-[#0F2744] hover:text-[#0F2744] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            tabIndex={0}
            aria-label="Project photography gallery viewer. Use left and right arrow keys to change image."
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') handlePrev();
              if (e.key === 'ArrowRight') handleNext();
            }}
            className="space-y-5 focus-visible:outline-2 focus-visible:outline-[#246CC3] rounded-2xl"
          >
            <div className="overflow-hidden rounded-2xl border border-[#E6E2D8] bg-[#F3F1EC] shadow-[0_20px_50px_-20px_rgba(15,39,68,0.12)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.src}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.32, ease: PBM_EASE }}
                  className="aspect-[3/2] max-h-[620px] w-full"
                >
                  <SafeImage
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    loading="eager"
                    className="w-full h-full object-cover object-[50%_40%]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
              <div>
                <span className="font-semibold text-[#0F2744]">{activePhoto.stage}</span>
                <span aria-hidden="true" className="mx-2 text-[#6B7280]">
                  ·
                </span>
                <span className="text-[#4B5563]">{activePhoto.caption}</span>
              </div>
              <span className="text-xs text-[#6B7280] shrink-0">{activePhoto.credit}</span>
            </div>

            <div className={`grid ${thumbnailGridClass} gap-3.5 pt-3`}>
              {chronologicalGallery.map((photo, idx) => {
                const selected = idx === galleryIndex;
                return (
                  <button
                    key={photo.stage}
                    type="button"
                    aria-label={`View ${photo.stage}`}
                    aria-pressed={selected}
                    onClick={() => setGalleryIndex(idx)}
                    className={`group relative text-left rounded-xl overflow-hidden border bg-white transition-all cursor-pointer ${
                      selected
                        ? 'border-[#246CC3] ring-1 ring-[#246CC3]/30 shadow-[0_12px_30px_-15px_rgba(15,39,68,0.18)]'
                        : 'border-[#E6E2D8] opacity-85 hover:opacity-100 hover:border-[#0F2744]/40'
                    }`}
                  >
                    <div className="overflow-hidden aspect-[3/2] bg-[#F3F1EC]">
                      <SafeImage
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover object-[50%_40%] transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="px-3 py-2.5 space-y-1">
                      <div className="text-xs font-semibold text-[#0F2744] flex items-center justify-between gap-1.5">
                        <span className="truncate">{photo.stage}</span>
                        {selected && (
                          <motion.span
                            layoutId="gallery-thumb-dot"
                            transition={PBM_SPRING}
                            className="w-2 h-2 rounded-full bg-[#246CC3] shrink-0"
                          />
                        )}
                      </div>
                      <p className="text-[11px] text-[#4B5563] line-clamp-2 leading-relaxed">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. How PBM Was Used (Open Editorial Sequence + Sample Stage View) */}
      <section className="bg-[#F3F1EC] border-b border-[#E6E2D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#111827]">
              How PBM supports {project.pbmWorkflow.stage.toLowerCase()}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-[#DDD8CC]">
            {workflowStages.map((item, idx) => (
              <div
                key={item.title}
                className={`space-y-2.5 ${
                  idx === 0 ? 'lg:pr-8' : idx === 1 ? 'lg:px-8' : 'lg:pl-8'
                }`}
              >
                <h3 className="text-base font-bold text-[#0F2744]">{item.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <ParallaxDepth speed={14} scaleRange={[0.988, 1.008]}>
              <CostVarianceVisual />
            </ParallaxDepth>
          </div>
        </div>
      </section>

      {/* 6. Related Modules */}
      <section className="bg-[#FAF9F6]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F2744] mb-8">
            PBM modules supporting this build
          </h2>
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              linkedModules.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
            } gap-8`}
          >
            {linkedModules.map((mod) => (
              <Link
                key={mod.slug}
                to={mod.path}
                onClick={() =>
                  trackEvent('project_to_module_visit', `/projects/${project.slug}`, {
                    projectSlug: project.slug,
                    moduleSlug: mod.slug,
                  })
                }
                className="group pt-5 border-t border-[#E6E2D8] hover:border-[#246CC3] space-y-2 transition-colors"
              >
                <div className="text-base font-bold text-[#0F2744] group-hover:text-[#246CC3] transition-colors">
                  {mod.name}
                </div>
                <p className="text-xs text-[#4B5563] leading-relaxed">{mod.workLabel}.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <DemoCloseBand />
    </div>
  );
}
