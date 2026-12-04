import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { SafeImage } from './SafeImage';

/** Exponential ease-out curve used across PBM motion choreography */
export const PBM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Quiet, responsive spring for scroll-linked motion */
export const PBM_SPRING = {
  stiffness: 185,
  damping: 32,
  mass: 0.75,
} as const;

/** Safe viewport trigger config that never leaves tall sections stuck invisible */
export const PBM_VIEWPORT = {
  once: true,
  amount: 0.08,
} as const;

/* ============================================================================
 * 1. BlueprintScrollRail
 * Whisper-quiet 2px scroll progress hairline at the top of the viewport.
 * ========================================================================== */

export interface BlueprintScrollRailProps {
  className?: string;
  /** Retained for backward compatibility; no floating HUD badge is rendered. */
  showElevationTag?: boolean;
}

export function BlueprintScrollRail({
  className = '',
}: BlueprintScrollRailProps) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 inset-x-0 z-50 pointer-events-none select-none ${className}`}
    >
      <div className="h-[2px] w-full bg-transparent">
        <motion.div
          style={{
            scaleX: prefersReduced ? scrollYProgress : smoothProgress,
            transformOrigin: '0% 50%',
          }}
          className="h-full w-full bg-[#246CC3]/85"
        />
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. DraftingRule
 * Single subtle 1px scroll-drawn warm limestone hairline divider.
 * ========================================================================== */

export interface DraftingRuleProps {
  className?: string;
  /** Retained for backward compatibility; suppressed for quiet editorial layout */
  label?: string;
  /** Retained for backward compatibility; suppressed for quiet editorial layout */
  code?: string;
  variant?: 'light' | 'dark';
}

export function DraftingRule({
  className = '',
  variant = 'light',
}: DraftingRuleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.94', 'start 0.5'],
  });

  const smoothScale = useSpring(
    useTransform(scrollYProgress, [0, 1], [0.06, 1]),
    { stiffness: 180, damping: 32 }
  );

  const isDark = variant === 'dark';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative w-full py-1 overflow-hidden ${className}`}
    >
      <motion.div
        style={{
          scaleX: prefersReduced ? 1 : smoothScale,
          transformOrigin: '0% 50%',
        }}
        className={`w-full h-px ${isDark ? 'bg-white/15' : 'bg-[#E6E2D8]'}`}
      />
    </div>
  );
}

/* ============================================================================
 * 3. ParallaxDepth
 * Scroll-scrubbed vertical parallax & subtle scale/elevation wrapper.
 * ========================================================================== */

export type ParallaxScrollOffset = NonNullable<
  Parameters<typeof useScroll>[0]
>['offset'];

export interface ParallaxDepthProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical travel in pixels from +speed to -speed (negative reverses direction) */
  speed?: number;
  /** Optional subtle scale range over scroll progress, e.g. [0.98, 1.01] */
  scaleRange?: [number, number];
  /** Optional subtle architectural tilt in degrees that settles flat toward center */
  rotateX?: number;
  offset?: ParallaxScrollOffset;
}

export function ParallaxDepth({
  children,
  className = '',
  speed = 26,
  scaleRange,
  rotateX = 0,
  offset = ['start end', 'end start'],
}: ParallaxDepthProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  const y = useSpring(rawY, { stiffness: 155, damping: 28, mass: 0.65 });

  const rawScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    scaleRange ? [scaleRange[0], 1, scaleRange[1]] : [1, 1, 1]
  );
  const scale = useSpring(rawScale, { stiffness: 160, damping: 30 });

  const rawRotateX = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    rotateX ? [rotateX, 0, -rotateX * 0.4] : [0, 0, 0]
  );
  const smoothRotateX = useSpring(rawRotateX, { stiffness: 160, damping: 30 });

  if (prefersReduced) {
    return (
      <div ref={ref} className={`relative ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={rotateX ? { perspective: 1200 } : undefined}
    >
      <motion.div
        style={{
          y,
          scale: scaleRange ? scale : undefined,
          rotateX: rotateX ? smoothRotateX : undefined,
          willChange: 'transform',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ============================================================================
 * 4. AperturePhotoReveal
 * Pure, unobstructed architectural photography: scroll-linked inset aperture
 * opening, gentle 1.10 -> 1.0 scale settle, and subtle inner vertical parallax.
 * ========================================================================== */

export interface AperturePhotoRevealProps {
  src?: string;
  alt?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  children?: React.ReactNode;
  className?: string;
  imageClassName?: string;
  /** Tailwind aspect or height class applied to the frame */
  aspectClassName?: string;
  /** Retained for backward compatibility; suppressed to keep photography pure */
  plateCode?: string;
  /** Optional quiet caption shown below the photograph */
  caption?: string;
  /** Inner parallax travel in percent (default 5) */
  parallaxPercent?: number;
}

export function AperturePhotoReveal({
  src,
  alt = '',
  fallbackTitle,
  loading = 'lazy',
  children,
  className = '',
  imageClassName = 'w-full h-full object-cover',
  aspectClassName = 'aspect-[16/10]',
  caption,
  parallaxPercent = 5,
}: AperturePhotoRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', 'end 0.12'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.72,
  });

  const clipPath = useTransform(
    smoothProgress,
    [0, 0.38],
    ['inset(4.5% 3% 4.5% 3% round 16px)', 'inset(0% 0% 0% 0% round 16px)']
  );

  const imageScale = useTransform(smoothProgress, [0, 0.48, 1], [1.1, 1.025, 1.0]);
  const imageY = useTransform(
    smoothProgress,
    [0, 1],
    [`-${parallaxPercent}%`, `${parallaxPercent}%`]
  );

  return (
    <figure ref={ref} className={`relative ${className}`}>
      <motion.div
        style={prefersReduced ? undefined : { clipPath }}
        className={`relative overflow-hidden rounded-2xl bg-[#F3F1EC] ${aspectClassName}`}
      >
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  scale: imageScale,
                  y: imageY,
                  willChange: 'transform',
                }
          }
          className="w-full h-full"
        >
          {src ? (
            <SafeImage
              src={src}
              alt={alt}
              loading={loading}
              fallbackTitle={fallbackTitle}
              className={imageClassName}
            />
          ) : (
            children
          )}
        </motion.div>
      </motion.div>

      {caption && (
        <figcaption className="mt-3 text-xs text-[#52525B] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ============================================================================
 * 5. ElevationReveal
 * Quiet architectural entrance with exponential ease-out [0.22, 1, 0.36, 1].
 * Always uses safe viewport amount (0.08) and respects reduced motion.
 * ========================================================================== */

export interface ElevationRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  /** Subtle inset clip reveal */
  clip?: boolean;
}

export function ElevationReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.54,
  direction = 'up',
  distance = 14,
  clip = false,
}: ElevationRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const offsetMap = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  };

  const { x, y } = offsetMap[direction];

  return (
    <motion.div
      initial={{
        opacity: 0,
        x,
        y,
        ...(clip ? { clipPath: 'inset(0% 0% 8% 0%)' } : {}),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        ...(clip ? { clipPath: 'inset(0% 0% 0% 0%)' } : {}),
      }}
      viewport={PBM_VIEWPORT}
      transition={{
        duration,
        delay,
        ease: PBM_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
 * 6. ScrollScrubbedTimeline & ScrollScrubbedTimelineItem
 * Minimal scroll-scrubbed progress line (#0F2744 -> #246CC3) over warm
 * limestone (#E6E2D8) with crisp, understated step nodes.
 * ========================================================================== */

interface TimelineContextValue {
  progress: MotionValue<number>;
  orientation: 'vertical' | 'horizontal';
  theme: 'light' | 'dark';
}

const TimelineContext = createContext<TimelineContextValue | null>(null);

export interface ScrollScrubbedTimelineProps {
  children: React.ReactNode;
  className?: string;
  orientation?: 'vertical' | 'horizontal';
  theme?: 'light' | 'dark';
}

export function ScrollScrubbedTimeline({
  children,
  className = '',
  orientation = 'vertical',
  theme = 'light',
}: ScrollScrubbedTimelineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.78', 'end 0.55'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 32,
    mass: 0.7,
  });

  const ctxValue = useMemo<TimelineContextValue>(
    () => ({
      progress: prefersReduced ? scrollYProgress : smoothProgress,
      orientation,
      theme,
    }),
    [prefersReduced, scrollYProgress, smoothProgress, orientation, theme]
  );

  const isDark = theme === 'dark';
  const trackBg = isDark ? 'bg-white/15' : 'bg-[#DDD8CC]';
  const fillBg = isDark
    ? 'bg-gradient-to-b from-[#60A5FA] to-[#246CC3]'
    : 'bg-gradient-to-b from-[#0F2744] to-[#246CC3]';
  const fillHorizontalBg = isDark
    ? 'bg-gradient-to-r from-[#60A5FA] to-[#246CC3]'
    : 'bg-gradient-to-r from-[#0F2744] to-[#246CC3]';

  if (orientation === 'horizontal') {
    return (
      <TimelineContext.Provider value={ctxValue}>
        <div ref={ref} className={`relative ${className}`}>
          {/* Desktop horizontal progress line */}
          <div
            aria-hidden="true"
            className={`hidden lg:block absolute top-[15px] left-4 right-4 h-[1.5px] ${trackBg} rounded-full overflow-hidden`}
          >
            <motion.div
              style={{
                scaleX: prefersReduced ? 1 : smoothProgress,
                transformOrigin: '0% 50%',
              }}
              className={`h-full w-full ${fillHorizontalBg}`}
            />
          </div>

          {/* Mobile vertical fallback line */}
          <div
            aria-hidden="true"
            className={`lg:hidden absolute top-4 bottom-4 left-[15px] w-[1.5px] ${trackBg} rounded-full overflow-hidden`}
          >
            <motion.div
              style={{
                scaleY: prefersReduced ? 1 : smoothProgress,
                transformOrigin: '50% 0%',
              }}
              className={`w-full h-full ${fillBg}`}
            />
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {children}
          </div>
        </div>
      </TimelineContext.Provider>
    );
  }

  return (
    <TimelineContext.Provider value={ctxValue}>
      <div ref={ref} className={`relative pl-10 sm:pl-12 ${className}`}>
        {/* Vertical scroll-scrubbed line */}
        <div
          aria-hidden="true"
          className={`absolute left-[15px] top-3 bottom-3 w-[1.5px] ${trackBg} rounded-full overflow-hidden`}
        >
          <motion.div
            style={{
              scaleY: prefersReduced ? 1 : smoothProgress,
              transformOrigin: '50% 0%',
            }}
            className={`w-full h-full ${fillBg}`}
          />
        </div>

        <div className="space-y-9">{children}</div>
      </div>
    </TimelineContext.Provider>
  );
}

export interface ScrollScrubbedTimelineItemProps {
  children: React.ReactNode;
  /** Short numeral rendered inside the node, e.g. "1" or "01" */
  step?: string;
  /** 0-based index of this item for automatic node illumination */
  index?: number;
  /** Total number of items in the timeline */
  total?: number;
  className?: string;
}

export function ScrollScrubbedTimelineItem({
  children,
  step,
  index = 0,
  total = 4,
  className = '',
}: ScrollScrubbedTimelineItemProps) {
  const ctx = useContext(TimelineContext);
  const prefersReduced = useReducedMotion();
  const [lit, setLit] = useState(index === 0 || Boolean(prefersReduced));

  const threshold = total <= 1 ? 0 : (index / Math.max(1, total - 1)) * 0.88;

  useEffect(() => {
    if (!ctx || prefersReduced) {
      setLit(true);
      return;
    }
    const check = (val: number) => {
      setLit(index === 0 ? true : val >= threshold - 0.04);
    };
    check(ctx.progress.get());
    const unsub = ctx.progress.on('change', check);
    return unsub;
  }, [ctx, index, threshold, prefersReduced]);

  const isHorizontal = ctx?.orientation === 'horizontal';
  const isDark = ctx?.theme === 'dark';
  const badgeText = step ?? String(index + 1);

  const nodeClasses = lit
    ? isDark
      ? 'bg-[#246CC3] border-[#246CC3] text-white'
      : 'bg-[#0F2744] border-[#0F2744] text-white'
    : isDark
      ? 'bg-[#0F2744] border-white/25 text-white/60'
      : 'bg-[#FAF9F6] border-[#DDD8CC] text-[#52525B]';

  if (isHorizontal) {
    return (
      <div className={`relative pl-10 lg:pl-0 ${className}`}>
        <div className="absolute left-0 top-0 lg:static lg:mb-4 flex items-center">
          <motion.div
            animate={lit ? { scale: 1 } : { scale: 0.94 }}
            transition={{ duration: 0.25, ease: PBM_EASE }}
            className={`relative z-10 w-8 h-8 rounded-full border flex items-center justify-center font-mono text-xs font-medium tabular-nums transition-colors duration-300 ${nodeClasses}`}
          >
            {badgeText}
          </motion.div>
        </div>

        <div>{children}</div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <motion.div
        animate={lit ? { scale: 1 } : { scale: 0.94 }}
        transition={{ duration: 0.25, ease: PBM_EASE }}
        className={`absolute -left-10 sm:-left-12 top-0.5 z-10 w-8 h-8 rounded-full border flex items-center justify-center font-mono text-xs font-medium tabular-nums transition-colors duration-300 ${nodeClasses}`}
      >
        {badgeText}
      </motion.div>

      <div>{children}</div>
    </div>
  );
}

/* ============================================================================
 * 7. StickyScrollShowcase
 * Clean 2-column layout where a sticky anchor column stays fixed while right-
 * column items scroll past, exposing (activeIndex, activeItem, progress) to
 * renderSticky with zero noisy HUD chrome.
 * ========================================================================== */

export interface StickyScrollItem {
  id: string;
  step?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  content: React.ReactNode;
}

export interface StickyScrollShowcaseProps {
  items: StickyScrollItem[];
  renderSticky: (
    activeIndex: number,
    activeItem: StickyScrollItem,
    progress: MotionValue<number>
  ) => React.ReactNode;
  className?: string;
  stickyColClassName?: string;
  scrollColClassName?: string;
  stickyTopClassName?: string;
  /** Retained for backward compatibility; HUD bar is intentionally omitted */
  showStepCounter?: boolean;
  /** Retained for backward compatibility */
  counterLabel?: string;
  theme?: 'light' | 'dark';
  reverse?: boolean;
}

export function StickyScrollShowcase({
  items,
  renderSticky,
  className = '',
  stickyColClassName = 'lg:col-span-5',
  scrollColClassName = 'lg:col-span-7',
  stickyTopClassName = 'lg:top-28',
  reverse = false,
}: StickyScrollShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.35', 'end 0.7'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 34,
  });

  useEffect(() => {
    if (items.length === 0) return;

    const updateActive = () => {
      const targetY = window.innerHeight * 0.4;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + Math.min(rect.height * 0.35, 120);
        const dist = Math.abs(center - targetY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [items.length]);

  const safeIndex = Math.min(activeIndex, Math.max(0, items.length - 1));
  const activeItem = items[safeIndex];

  if (!activeItem) return null;

  return (
    <div
      ref={containerRef}
      className={`relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start ${className}`}
    >
      {/* Clean editorial sticky anchor column */}
      <div
        className={`${stickyColClassName} lg:sticky ${stickyTopClassName} lg:self-start ${
          reverse ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        {renderSticky(
          safeIndex,
          activeItem,
          prefersReduced ? scrollYProgress : smoothProgress
        )}
      </div>

      {/* Scrolling content column */}
      <div
        className={`${scrollColClassName} ${
          reverse ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        {items.map((item, idx) => {
          const isActive = idx === safeIndex;
          return (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              data-active={isActive ? 'true' : 'false'}
              className={`transition-opacity duration-300 ${
                isActive ? 'opacity-100' : 'opacity-85 lg:opacity-70 hover:opacity-100'
              }`}
            >
              {item.content}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * 8. ScrollSplitPanel
 * Two opposing panels that gently converge (or open) with horizontal/scale
 * scroll-linked motion inside an overflow-x-clip container.
 * ========================================================================== */

export interface ScrollSplitPanelProps {
  left: React.ReactNode;
  right: React.ReactNode;
  className?: string;
  leftClassName?: string;
  rightClassName?: string;
  /** 'converge' draws panels inward into alignment; 'open' expands subtly outward */
  mode?: 'converge' | 'open';
  /** Maximum horizontal offset in px (subtle by default) */
  distance?: number;
  /** Optional center axis hairline (default false for clean whitespace) */
  showCenterAxis?: boolean;
}

export function ScrollSplitPanel({
  left,
  right,
  className = '',
  leftClassName = '',
  rightClassName = '',
  mode = 'converge',
  distance = 22,
  showCenterAxis = false,
}: ScrollSplitPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.92', 'center 0.54'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 32,
    mass: 0.7,
  });

  const leftX = useTransform(
    smooth,
    [0, 1],
    mode === 'converge' ? [-distance, 0] : [0, -distance * 0.4]
  );
  const rightX = useTransform(
    smooth,
    [0, 1],
    mode === 'converge' ? [distance, 0] : [0, distance * 0.4]
  );
  const panelScale = useTransform(smooth, [0, 1], [0.985, 1]);
  const axisScaleY = useTransform(smooth, [0.1, 1], [0.15, 1]);

  return (
    <div ref={ref} className={`relative overflow-x-clip ${className}`}>
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        {showCenterAxis && (
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : axisScaleY,
              transformOrigin: '50% 0%',
            }}
            className="hidden lg:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-[#E6E2D8]"
          />
        )}

        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  x: leftX,
                  scale: panelScale,
                  willChange: 'transform',
                }
          }
          className={`min-w-0 ${leftClassName}`}
        >
          {left}
        </motion.div>

        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  x: rightX,
                  scale: panelScale,
                  willChange: 'transform',
                }
          }
          className={`min-w-0 ${rightClassName}`}
        >
          {right}
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 9. AnimatedStatNumber
 * Smooth tabular-nums count-up triggered when entering the viewport.
 * ========================================================================== */

export interface AnimatedStatNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  formatLocale?: boolean;
  className?: string;
}

export function AnimatedStatNumber({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1.0,
  formatLocale = true,
  className = '',
}: AnimatedStatNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(
    prefersReduced ? value : 0
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    const controls = animate(0, value, {
      duration,
      ease: PBM_EASE,
      onUpdate: (latest) => {
        setDisplayValue(latest);
      },
      onComplete: () => {
        setDisplayValue(value);
      },
    });

    return () => controls.stop();
  }, [isInView, value, duration, prefersReduced]);

  const formatted = useMemo(() => {
    const safeVal = Number.isFinite(displayValue) ? displayValue : value;
    if (formatLocale) {
      return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(decimals === 0 ? Math.round(safeVal) : safeVal);
    }
    return decimals === 0 ? String(Math.round(safeVal)) : safeVal.toFixed(decimals);
  }, [displayValue, value, decimals, formatLocale]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* ============================================================================
 * 10. InteractiveSurfaceCard
 * Elevated crisp white surface over warm alabaster/stone with warm limestone
 * border (#E6E2D8) and soft architectural shadow lift on hover.
 * ========================================================================== */

export interface InteractiveSurfaceCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'blue' | 'navy' | 'amber' | 'emerald';
  /** Retained for backward compatibility; corner marks are intentionally omitted */
  cornerMarks?: boolean;
  interactive?: boolean;
  as?: 'div' | 'article';
}

const ACCENT_BORDER_HOVER: Record<
  NonNullable<InteractiveSurfaceCardProps['accent']>,
  string
> = {
  blue: 'hover:border-[#DDD8CC]',
  navy: 'hover:border-[#0F2744]/30',
  amber: 'hover:border-amber-400/50',
  emerald: 'hover:border-emerald-400/50',
};

export function InteractiveSurfaceCard({
  children,
  className = '',
  accent = 'blue',
  interactive = true,
  as = 'div',
}: InteractiveSurfaceCardProps) {
  const prefersReduced = useReducedMotion();
  const borderHover = ACCENT_BORDER_HOVER[accent];
  const MotionTag = as === 'article' ? motion.article : motion.div;

  return (
    <MotionTag
      whileHover={
        interactive && !prefersReduced
          ? { y: -2, transition: { duration: 0.22, ease: PBM_EASE } }
          : undefined
      }
      className={`relative rounded-2xl border border-[#E6E2D8] bg-white transition-[border-color,box-shadow] duration-200 ${
        interactive
          ? `${borderHover} hover:shadow-[0_20px_50px_-20px_rgba(15,39,68,0.12)]`
          : ''
      } ${className}`}
    >
      {children}
    </MotionTag>
  );
}
