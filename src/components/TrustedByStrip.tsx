import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import periwinkleCrestImg from '../assets/logos/periwinkle-crest.png';
import periwinkleCondosImg from '../assets/logos/periwinkle-condos.png';
import psiGlobalImg from '../assets/logos/psi-global.png';
import westfieldEnergyImg from '../assets/logos/westfield-energy.png';

interface BrandLogo {
  id: string;
  name: string;
  src: string;
  naturalWidth: number;
  naturalHeight: number;
  heightClass: string;
  restingFilter: string;
}

const TRUSTED_LOGOS: BrandLogo[] = [
  {
    id: 'periwinkle-crest',
    name: 'Periwinkle',
    src: periwinkleCrestImg,
    naturalWidth: 413,
    naturalHeight: 400,
    heightClass: 'h-12 sm:h-14',
    restingFilter:
      'grayscale(100%) brightness(0.54) contrast(1.32) sepia(32%) hue-rotate(176deg) saturate(175%)',
  },
  {
    id: 'periwinkle-condos',
    name: 'Periwinkle Condos',
    src: periwinkleCondosImg,
    naturalWidth: 480,
    naturalHeight: 317,
    heightClass: 'h-11 sm:h-[52px]',
    restingFilter:
      'grayscale(100%) brightness(0.6) contrast(1.25) sepia(32%) hue-rotate(176deg) saturate(175%)',
  },
  {
    id: 'psi-global',
    name: 'PSI Global Logistics',
    src: psiGlobalImg,
    naturalWidth: 480,
    naturalHeight: 146,
    heightClass: 'h-8 sm:h-9',
    restingFilter:
      'grayscale(100%) brightness(0.96) contrast(1.06) sepia(30%) hue-rotate(176deg) saturate(175%)',
  },
  {
    id: 'westfield-energy',
    name: 'Westfield Energy',
    src: westfieldEnergyImg,
    naturalWidth: 300,
    naturalHeight: 48,
    heightClass: 'h-6 sm:h-7',
    restingFilter:
      'grayscale(100%) brightness(0.9) contrast(1.1) sepia(30%) hue-rotate(176deg) saturate(175%)',
  },
];

// 6 repeats (24 logos total) guarantee full edge-to-edge coverage across
// ultrawide viewports throughout the entire scroll-driven horizontal glide.
const SCROLL_TRACK_LOGOS: { key: string; logo: BrandLogo }[] = [
  0, 1, 2, 3, 4, 5,
].flatMap((cycle) =>
  TRUSTED_LOGOS.map((logo) => ({
    key: `${logo.id}-${cycle}`,
    logo,
  }))
);

function LogoMark({
  itemKey,
  logo,
  isRevealed,
  onReveal,
  onReset,
  decorative = false,
  className = '',
}: {
  itemKey: string;
  logo: BrandLogo;
  isRevealed: boolean;
  onReveal: (key: string) => void;
  onReset: (key: string) => void;
  decorative?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden={decorative || undefined}
      tabIndex={decorative ? undefined : 0}
      onMouseEnter={() => onReveal(itemKey)}
      onMouseLeave={() => onReset(itemKey)}
      onFocus={() => onReveal(itemKey)}
      onBlur={() => onReset(itemKey)}
      className={`flex items-center justify-center shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-[#246CC3] focus-visible:outline-offset-4 ${className}`}
    >
      <img
        src={logo.src}
        alt={decorative ? '' : logo.name}
        width={logo.naturalWidth}
        height={logo.naturalHeight}
        loading="eager"
        decoding="async"
        draggable={false}
        style={{
          filter: isRevealed ? 'none' : logo.restingFilter,
        }}
        className={`${logo.heightClass} w-auto max-w-none object-contain select-none cursor-pointer transition-[filter,opacity,transform] duration-300 ease-out ${
          isRevealed ? 'opacity-100 scale-[1.03]' : 'opacity-78 scale-100'
        }`}
      />
    </div>
  );
}

/**
 * TrustedByStrip
 *
 * Quiet editorial client strip mounted on the Homepage between the Hero build
 * evolution stage and the Three Decisions morph section.
 * - Moves smoothly left-to-right ONLY as the user scrolls through the section
 *   (useScroll + useTransform + useSpring; completely stationary when not scrolling).
 * - Logos rest in a harmonized cool blue-tinted slate gray and smoothly reveal
 *   their full original brand colors on mouse hover or keyboard focus.
 * - Renders a clean, centered static row of the 4 unique logos under
 *   prefers-reduced-motion: reduce.
 */
export function TrustedByStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const [revealedKey, setRevealedKey] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.35,
  });

  // Glide left-to-right as the user scrolls down while keeping generous logo
  // bleed off both left and right edges at every scroll position (0% -> 100%).
  const trackX = useTransform(smoothProgress, [0, 1], ['-18%', '-6%']);

  const handleReveal = (key: string) => setRevealedKey(key);
  const handleReset = (key: string) =>
    setRevealedKey((current) => (current === key ? null : current));

  return (
    <section
      ref={sectionRef}
      aria-label="Trusted by organizations"
      data-testid="trusted-by-strip"
      className="relative bg-[#FAF9F6] border-b border-[#E6E2D8]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <p className="text-center text-sm font-medium text-[#52525B] tracking-tight mb-7 sm:mb-9">
          Trusted by
        </p>

        {prefersReduced ? (
          <div
            data-testid="trusted-by-static"
            className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-x-10 sm:gap-x-14 lg:gap-x-20 gap-y-6"
          >
            {TRUSTED_LOGOS.map((logo) => (
              <LogoMark
                key={logo.id}
                itemKey={logo.id}
                logo={logo}
                isRevealed={revealedKey === logo.id}
                onReveal={handleReveal}
                onReset={handleReset}
              />
            ))}
          </div>
        ) : (
          <div
            data-testid="trusted-by-marquee"
            className="pbm-marquee-viewport pbm-marquee-mask w-full"
          >
            <motion.div
              data-testid="trusted-by-track"
              style={{ x: trackX, willChange: 'transform' }}
              className="flex items-center w-max"
            >
              {SCROLL_TRACK_LOGOS.map(({ key, logo }, idx) => (
                <LogoMark
                  key={key}
                  itemKey={key}
                  logo={logo}
                  decorative={idx >= TRUSTED_LOGOS.length}
                  isRevealed={revealedKey === key}
                  onReveal={handleReveal}
                  onReset={handleReset}
                  className="px-8 sm:px-12 lg:px-14"
                />
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
