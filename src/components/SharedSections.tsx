import { useId, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Link, useRouter } from './RouterContext';
import { trackEvent } from '../utils/validation';
import { PBM_EASE } from './ScrollAnimations';

/**
 * Pixel-accurate standalone PBM architectural mark (icon only, zero text),
 * derived directly from PBM-Logo_5cb62b6a.png (viewBox 0 0 420 380).
 */
function PbmArchitecturalImprint({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const roofGradId = `pbm-imprint-roof-${uid}`;
  const bodyGradId = `pbm-imprint-body-${uid}`;
  const edgeGradId = `pbm-imprint-edge-${uid}`;

  return (
    <svg
      viewBox="-2 -2 424 384"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id={roofGradId} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#4D9BFF" stopOpacity="0.26" />
          <stop offset="52%" stopColor="#246CC3" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#246CC3" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={bodyGradId} x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.065" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={edgeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
          <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      {/* Top PBM roof chevron */}
      <path
        d="M210 0 L420 121 V212 L210 92 L0 212 V121 Z"
        fill={`url(#${roofGradId})`}
        stroke="rgba(147, 197, 253, 0.24)"
        strokeWidth="1.25"
        strokeLinejoin="miter"
        vectorEffect="non-scaling-stroke"
      />

      {/* Lower-left architectural pillar */}
      <path
        d="M0 272 L71 231 V380 H0 Z"
        fill={`url(#${bodyGradId})`}
        stroke={`url(#${edgeGradId})`}
        strokeWidth="1.15"
        strokeLinejoin="miter"
        vectorEffect="non-scaling-stroke"
      />

      {/* Inner vertical pillar & double diagonal rafter beams */}
      <path
        d="M103 380 V212 L210 150 L420 272 V329 L201 209 L174 226 L420 364 V380 H347 L152 270 V380 Z"
        fill={`url(#${bodyGradId})`}
        stroke={`url(#${edgeGradId})`}
        strokeWidth="1.15"
        strokeLinejoin="miter"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function DemoCloseBand({
  heading = 'See PBM with your project priorities in mind.',
  body = 'In a live walkthrough, we review the cost, scheduling, inventory, and portfolio reporting workflows that matter most to your team.',
  secondaryLink,
}: {
  heading?: string;
  body?: string;
  secondaryLink?: { label: string; to: string };
}) {
  const { path } = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const panelY = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [16, 0, -10]),
    { stiffness: 165, damping: 32 }
  );

  const panelScale = useSpring(
    useTransform(scrollYProgress, [0, 0.45, 1], [0.985, 1, 1]),
    { stiffness: 165, damping: 32 }
  );

  const markY = useSpring(
    useTransform(scrollYProgress, [0, 1], [24, -18]),
    { stiffness: 140, damping: 30 }
  );

  const markScale = useSpring(
    useTransform(scrollYProgress, [0, 0.55, 1], [0.965, 1, 1.02]),
    { stiffness: 140, damping: 30 }
  );

  return (
    <section
      ref={sectionRef}
      className="bg-[#FAF9F6] py-16 sm:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          style={prefersReduced ? undefined : { y: panelY, scale: panelScale }}
          className="relative overflow-hidden rounded-3xl bg-[#0F2744] text-white px-7 py-14 sm:px-14 sm:py-20 shadow-[0_24px_60px_-24px_rgba(15,39,68,0.28)] ring-1 ring-inset ring-white/[0.07]"
        >
          {/* Subtle architectural radial depth behind right-side imprint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(620px circle at 84% 58%, rgba(36, 108, 195, 0.16), rgba(36, 108, 195, 0.04) 48%, transparent 74%)',
            }}
          />

          {/* Architectural PBM mark imprint anchored to right/bottom-right */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReduced
                ? undefined
                : { y: markY, scale: markScale, willChange: 'transform' }
            }
            className="pointer-events-none select-none absolute -right-6 -bottom-10 w-[210px] opacity-35 sm:-right-6 sm:-bottom-12 sm:w-[340px] sm:opacity-75 md:w-[400px] lg:-right-4 lg:-bottom-14 lg:w-[475px] lg:opacity-100"
          >
            <PbmArchitecturalImprint className="w-full h-auto block" />
          </motion.div>

          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-white">
              {heading}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed">
              {body}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/book-demo"
                onClick={() => trackEvent('demo_start', path, { placement: 'demo_close_band' })}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold bg-[#246CC3] hover:bg-[#1D5AA3] text-white rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Book a Demo</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              {secondaryLink && (
                <Link
                  to={secondaryLink.to}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white/95 border border-white/25 hover:border-white/45 hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{secondaryLink.label}</span>
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <div className="divide-y divide-[#E6E2D8] border-t border-b border-[#E6E2D8]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full py-6 flex items-center justify-between gap-4 text-left text-base sm:text-lg font-semibold text-[#0F2744] hover:text-[#246CC3] transition-colors cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#52525B]/60 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#246CC3]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.26, ease: PBM_EASE }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-8 text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-3xl">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
