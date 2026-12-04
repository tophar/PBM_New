import { useEffect, useRef, useState } from 'react';
import {
  animate,
  createScope,
  createTimeline,
  onScroll,
  type Scope,
  type ScrollObserver,
} from 'animejs';
import stage1FramingImg from '../../assets/images/mcculloch_hero_stage1_framing.jpg';
import stage2EnvelopeImg from '../../assets/images/mcculloch_hero_stage2_envelope.jpg';
import stage3CompletedImg from '../../assets/images/mcculloch_exterior_hero_1796192158503.jpg';
import {
  HeroBudgetVignette,
  HeroStockVignette,
  HeroTaskVignette,
} from './HomeHeroVignettes';

type BuildStageIndex = 0 | 1 | 2;

const BUILD_STAGES: {
  index: BuildStageIndex;
  shortLabel: string;
  label: string;
  targetProgress: number;
  completionPct: number;
}[] = [
  {
    index: 0,
    shortLabel: 'Framing',
    label: 'Structural Framing',
    targetProgress: 0,
    completionPct: 34,
  },
  {
    index: 1,
    shortLabel: 'Envelope',
    label: 'Envelope & Masonry',
    targetProgress: 0.5,
    completionPct: 68,
  },
  {
    index: 2,
    shortLabel: 'Completed',
    label: 'Completed Residence',
    targetProgress: 1,
    completionPct: 100,
  },
];

function useMediaQueryMatch(query: string, fallback = false): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return fallback;
    }
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);

  return matches;
}

/**
 * HeroBuildEvolution
 *
 * Anime.js v5 scroll-scrubbed construction evolution stage for the Homepage Hero.
 * Transforms McCulloch Circle Custom Home from Structural Framing (Stage 1) ->
 * Envelope & Masonry (Stage 2) -> Completed Residence (Stage 3) with pixel-aligned
 * upward clip-path sweeps, construction-front elevation hairlines, and 3-speed
 * floating PBM product vignettes.
 */
export function HeroBuildEvolution() {
  const isDesktop = useMediaQueryMatch('(min-width: 1024px)', true);
  const prefersReduced = useMediaQueryMatch('(prefers-reduced-motion: reduce)', false);

  const rootRef = useRef<HTMLDivElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<Scope | null>(null);
  const scrollObserverRef = useRef<ScrollObserver | null>(null);

  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);
  const front2Ref = useRef<HTMLDivElement>(null);
  const front3Ref = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeStage, setActiveStage] = useState<BuildStageIndex>(() =>
    prefersReduced ? 2 : 0
  );
  const [completionPct, setCompletionPct] = useState<number>(() =>
    prefersReduced ? 100 : 34
  );

  // Sync reduced-motion preference changes cleanly
  useEffect(() => {
    if (prefersReduced) {
      setActiveStage(2);
      setCompletionPct(100);
    } else if (!isDesktop) {
      setActiveStage(0);
      setCompletionPct(34);
    }
  }, [prefersReduced, isDesktop]);

  // Desktop Anime.js v5 scroll-scrubbed timeline (via createScope for StrictMode/HMR cleanup)
  useEffect(() => {
    if (!isDesktop || prefersReduced) {
      scrollObserverRef.current = null;
      return;
    }
    const rootEl = rootRef.current;
    const runwayEl = runwayRef.current;
    if (!rootEl || !runwayEl) return;

    const scope = createScope({ root: rootRef }).add(() => {
      const observer = onScroll({
        target: runwayEl,
        enter: { target: 'start', container: '24%' },
        leave: { target: 'end', container: 'end' },
        sync: 0.45,
        onUpdate: (self) => {
          const p = self.progress;
          const nextPct = Math.round(34 + p * 66);
          const nextStage: BuildStageIndex = p < 0.34 ? 0 : p < 0.72 ? 1 : 2;
          setCompletionPct((prev) => (prev === nextPct ? prev : nextPct));
          setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
        },
      });

      scrollObserverRef.current = observer;

      const tl = createTimeline({
        autoplay: observer,
        defaults: {
          ease: 'linear',
        },
      });

      // Subtle architectural frame expansion & radius settlement
      tl.add(
        '.hero-evo-frame',
        {
          scale: [0.96, 1],
          borderRadius: ['24px', '16px'],
          duration: 460,
          ease: 'outQuad',
        },
        0
      );

      // Gentle camera-breath scale across the stacked architectural photographs
      tl.add(
        '.hero-evo-img-stack',
        {
          scale: [1.045, 1.0],
          duration: 1000,
          ease: 'linear',
        },
        0
      );

      // Stage 2 (Envelope & Masonry): upward foundation-to-parapet clip sweep (0% -> 48%)
      tl.add(
        '.hero-evo-layer-2',
        {
          clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'],
          duration: 480,
          ease: 'inOutSine',
        },
        0
      );

      // Luminous architectural elevation hairline tracking Stage 2 construction front
      tl.add(
        '.hero-evo-front-2',
        {
          bottom: ['0%', '100%'],
          duration: 480,
          ease: 'inOutSine',
        },
        0
      );
      tl.add(
        '.hero-evo-front-2',
        {
          opacity: [0, 0.95],
          duration: 45,
          ease: 'outQuad',
        },
        0
      );
      tl.add(
        '.hero-evo-front-2',
        {
          opacity: [0.95, 0],
          duration: 60,
          ease: 'inQuad',
        },
        420
      );

      // Stage 3 (Completed Residence): upward finish sweep (52% -> 100%)
      tl.add(
        '.hero-evo-layer-3',
        {
          clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'],
          duration: 480,
          ease: 'inOutSine',
        },
        520
      );

      // Luminous architectural elevation hairline tracking Stage 3 construction front
      tl.add(
        '.hero-evo-front-3',
        {
          bottom: ['0%', '100%'],
          duration: 480,
          ease: 'inOutSine',
        },
        520
      );
      tl.add(
        '.hero-evo-front-3',
        {
          opacity: [0, 0.95],
          duration: 45,
          ease: 'outQuad',
        },
        520
      );
      tl.add(
        '.hero-evo-front-3',
        {
          opacity: [0.95, 0],
          duration: 65,
          ease: 'inQuad',
        },
        935
      );

      // Live hairline progress fill inside the architectural phase pill
      tl.add(
        '.hero-phase-progress-bar',
        {
          scaleX: [0.34, 1],
          duration: 1000,
          ease: 'linear',
        },
        0
      );

      // Floating PBM Product Vignettes — 3 distinct scroll-linked depth speeds
      // 1. Structural Steel Cost Drift: leads at Framing, glides smoothly upward
      tl.add(
        '.hero-vignette-budget',
        {
          translateY: [18, -44],
          duration: 1000,
          ease: 'linear',
        },
        0
      );

      // 2. Glazing Sign-Off Task: elevates smoothly into focus through Envelope
      tl.add(
        '.hero-vignette-task',
        {
          translateY: [44, -22],
          duration: 1000,
          ease: 'linear',
        },
        0
      );
      tl.add(
        '.hero-vignette-task',
        {
          opacity: [0.86, 1],
          duration: 400,
          ease: 'outQuad',
        },
        180
      );

      // 3. Subfloor Sheathing Stock Alert: settles smoothly into completion
      tl.add(
        '.hero-vignette-stock',
        {
          translateY: [60, -14],
          duration: 1000,
          ease: 'linear',
        },
        0
      );
      tl.add(
        '.hero-vignette-stock',
        {
          opacity: [0.84, 1],
          duration: 420,
          ease: 'outQuad',
        },
        260
      );
    });

    scopeRef.current = scope;

    return () => {
      scrollObserverRef.current = null;
      scope.revert();
      scopeRef.current = null;
    };
  }, [isDesktop, prefersReduced]);

  // Mobile or reduced-motion stage transition powered by Anime.js animate()
  const animateManualStage = (targetStage: BuildStageIndex) => {
    const stageMeta = BUILD_STAGES[targetStage];
    setActiveStage(targetStage);
    setCompletionPct(stageMeta.completionPct);

    const layer2 = layer2Ref.current;
    const layer3 = layer3Ref.current;
    const bar = progressBarRef.current;
    const duration = prefersReduced ? 0 : 720;

    if (layer2) {
      animate(layer2, {
        clipPath:
          targetStage >= 1 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
        duration,
        ease: 'outExpo',
      });
    }

    if (layer3) {
      animate(layer3, {
        clipPath:
          targetStage >= 2 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
        duration,
        ease: 'outExpo',
      });
    }

    if (bar) {
      animate(bar, {
        scaleX: stageMeta.completionPct / 100,
        duration: prefersReduced ? 0 : 520,
        ease: 'outCubic',
      });
    }

    // Subtle construction-front shimmer on non-reduced mobile transitions
    if (!prefersReduced) {
      const frontEl = targetStage === 1 ? front2Ref.current : targetStage === 2 ? front3Ref.current : null;
      if (frontEl) {
        animate(frontEl, {
          bottom: ['0%', '100%'],
          opacity: [0.9, 0],
          duration: 680,
          ease: 'outExpo',
        });
      }
    }
  };

  // Interactive click handler on the minimal architectural phase pill
  const handleSelectStage = (targetStage: BuildStageIndex) => {
    if (isDesktop && !prefersReduced && scrollObserverRef.current) {
      const obs = scrollObserverRef.current;
      obs.updateBounds();
      const targetProgress = BUILD_STAGES[targetStage].targetProgress;
      const targetScrollY =
        targetStage === 0
          ? Math.max(0, obs.offsetStart - 16)
          : obs.offsetStart + obs.distance * targetProgress;

      window.scrollTo({
        top: targetScrollY,
        behavior: 'smooth',
      });
      return;
    }

    animateManualStage(targetStage);
  };

  const currentStageMeta = BUILD_STAGES[activeStage];
  const initialLayer2Clip = prefersReduced
    ? 'inset(0% 0% 0% 0%)'
    : 'inset(100% 0% 0% 0%)';
  const initialLayer3Clip = prefersReduced
    ? 'inset(0% 0% 0% 0%)'
    : 'inset(100% 0% 0% 0%)';

  return (
    <div ref={rootRef} className="relative mt-10 sm:mt-14 lg:mt-16">
      {/* Tall desktop sticky scroll runway (zero overflow-hidden ancestor) */}
      <div
        ref={runwayRef}
        data-testid="hero-build-evolution"
        data-active-stage={activeStage}
        data-completion-pct={completionPct}
        className={`relative ${!prefersReduced ? 'lg:h-[210vh]' : ''}`}
      >
        <div
          className={`relative lg:px-6 ${
            !prefersReduced ? 'lg:sticky lg:top-24' : ''
          }`}
        >
          {/* Expanding Architectural Frame containing 3 pixel-aligned build layers */}
          <div className="hero-evo-frame relative overflow-hidden rounded-[20px] lg:rounded-[24px] border border-[#E6E2D8] bg-[#0F2744]/5 shadow-[0_30px_70px_-24px_rgba(15,39,68,0.22)] aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/9] lg:max-h-[72vh] w-full will-change-transform">
            <div className="hero-evo-img-stack relative w-full h-full will-change-transform">
              {/* Stage 1 (Base Layer): Uncompleted Structural Steel & Timber Framing */}
              <img
                src={stage1FramingImg}
                alt="McCulloch Circle Custom Home under active three-story steel and timber structural framing"
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover select-none"
              />

              {/* Stage 2 (Middle Layer): Envelope, Stucco & Partial Limestone Masonry */}
              <div
                ref={layer2Ref}
                data-testid="hero-stage-layer-2"
                style={{ clipPath: initialLayer2Clip }}
                className="hero-evo-layer-2 absolute inset-0 w-full h-full will-change-[clip-path]"
              >
                <img
                  src={stage2EnvelopeImg}
                  alt="McCulloch Circle Custom Home during exterior stucco, glazing envelope, and limestone masonry installation"
                  loading="eager"
                  className="w-full h-full object-cover select-none"
                />
              </div>

              {/* Stage 3 (Top Layer): Completed Architectural Residence */}
              <div
                ref={layer3Ref}
                data-testid="hero-stage-layer-3"
                style={{ clipPath: initialLayer3Clip }}
                className="hero-evo-layer-3 absolute inset-0 w-full h-full will-change-[clip-path]"
              >
                <img
                  src={stage3CompletedImg}
                  alt="Completed three-story McCulloch Circle custom home with warm limestone facade, architectural glazing, and landscaping"
                  loading="eager"
                  className="w-full h-full object-cover select-none"
                />
              </div>
            </div>

            {/* Razor-thin luminous construction-front elevation hairlines */}
            <div
              ref={front2Ref}
              aria-hidden="true"
              style={{ bottom: '0%', opacity: 0 }}
              className="hero-evo-front-2 pointer-events-none absolute inset-x-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#93C5FD]/95 to-transparent shadow-[0_0_16px_rgba(147,197,253,0.75)]"
            />
            <div
              ref={front3Ref}
              aria-hidden="true"
              style={{ bottom: '0%', opacity: 0 }}
              className="hero-evo-front-3 pointer-events-none absolute inset-x-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-white/95 to-transparent shadow-[0_0_18px_rgba(255,255,255,0.85)]"
            />

            {/* Subtle architectural gradient for crisp pill legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F2744]/40 via-transparent to-[#0F2744]/5"
            />

            {/* Minimal Interactive Architectural Phase Pill (bottom-right on desktop) */}
            <div className="hidden sm:flex flex-col gap-2 absolute bottom-4 right-4 lg:bottom-5 lg:right-5 z-20 bg-[#0F2744]/82 backdrop-blur-md border border-white/15 text-white rounded-2xl px-4 py-3 shadow-[0_14px_34px_-10px_rgba(15,39,68,0.45)] min-w-[264px]">
              <div className="flex items-center justify-between gap-4">
                <span
                  data-testid="hero-stage-label"
                  className="text-xs font-semibold tracking-tight text-white"
                >
                  {currentStageMeta.label}
                </span>
                <span
                  data-testid="hero-stage-pct"
                  className="text-xs font-mono tabular-nums font-semibold text-blue-200"
                >
                  {completionPct}%
                </span>
              </div>

              <div
                aria-hidden="true"
                className="h-[2px] w-full rounded-full bg-white/20 overflow-hidden"
              >
                <div
                  ref={progressBarRef}
                  style={{
                    transform: `scaleX(${prefersReduced ? 1 : 0.34})`,
                    transformOrigin: '0% 50%',
                  }}
                  className="hero-phase-progress-bar h-full w-full bg-[#60A5FA]"
                />
              </div>

              <div
                role="tablist"
                aria-label="Build evolution stages"
                className="flex items-center gap-1 pt-0.5"
              >
                {BUILD_STAGES.map((stage) => {
                  const isCurrent = activeStage === stage.index;
                  return (
                    <button
                      key={stage.shortLabel}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => handleSelectStage(stage.index)}
                      className={`flex-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isCurrent
                          ? 'bg-white text-[#0F2744] font-semibold'
                          : 'text-white/75 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {stage.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Compact Interactive Stage Pill directly beneath the photo */}
          <div className="sm:hidden mt-3 flex flex-col gap-2 bg-[#0F2744] text-white rounded-xl px-3.5 py-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">{currentStageMeta.label}</span>
              <span className="font-mono tabular-nums text-blue-200 font-semibold">
                {completionPct}%
              </span>
            </div>
            <div
              role="tablist"
              aria-label="Build evolution stages"
              className="grid grid-cols-3 gap-1.5"
            >
              {BUILD_STAGES.map((stage) => {
                const isCurrent = activeStage === stage.index;
                return (
                  <button
                    key={stage.shortLabel}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => handleSelectStage(stage.index)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-white text-[#0F2744] font-semibold'
                        : 'bg-white/10 text-white/80 hover:bg-white/15'
                    }`}
                  >
                    {stage.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop Floating Product Vignettes choreographed by Anime.js */}
          <div className="hero-vignette-budget hidden lg:block lg:absolute lg:top-8 lg:left-0 z-20 w-[286px] xl:w-[308px] will-change-transform">
            <HeroBudgetVignette />
          </div>

          <div className="hero-vignette-task hidden lg:block lg:absolute lg:top-[34%] lg:right-0 z-20 w-[286px] xl:w-[308px] will-change-transform">
            <HeroTaskVignette />
          </div>

          <div className="hero-vignette-stock hidden lg:block lg:absolute lg:bottom-8 lg:left-10 z-20 w-[296px] xl:w-[320px] will-change-transform">
            <HeroStockVignette />
          </div>

          {/* Mobile / Tablet Clean Stacked Vignettes Below Photo (Zero Overlap) */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 lg:hidden">
            <HeroBudgetVignette />
            <HeroTaskVignette />
            <HeroStockVignette />
          </div>
        </div>
      </div>
    </div>
  );
}
