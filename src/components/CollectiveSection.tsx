import { useEffect, useRef, useState } from 'react';
import { type PortfolioItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface CollectiveSectionProps {
  members: PortfolioItem[];
  onSelectMember: (member: PortfolioItem) => void;
  isRevealed: boolean;
}

export function CollectiveSection({
  members,
  onSelectMember,
  isRevealed,
}: CollectiveSectionProps) {
  const headingRef = useRef<HTMLDivElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

  useEffect(() => {
    if (!isRevealed || hasEnteredView) return;
    const node = headingRef.current;
    if (!node) return;

    let observer: IntersectionObserver | null = null;

    // Wait for the post-intro reveal transition to settle before observing scroll arrival
    const armTimer = window.setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setHasEnteredView(true);
            observer?.disconnect();
          }
        },
        {
          rootMargin: '0px 0px -22% 0px',
          threshold: 0.9,
        }
      );

      observer.observe(node);
    }, 350);

    return () => {
      window.clearTimeout(armTimer);
      observer?.disconnect();
    };
  }, [isRevealed, hasEnteredView]);

  const showArcering = hasEnteredView;

  return (
    <section
      id="collectief"
      aria-label="Strategisch creatief collectief"
      className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-section"
    >
      <div ref={headingRef} className="mb-gutter-xl">
        <button
          type="button"
          onClick={() => {
            setHasEnteredView(true);
            setReplayCount((c) => c + 1);
          }}
          className="group relative inline-block text-left focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-electric-cobalt rounded-sm cursor-pointer"
        >
          {/* Green hatched highlight ("arcering") that sweeps in with a blender effect */}
          <span
            key={replayCount}
            aria-hidden="true"
            className={`absolute -inset-x-3 bottom-0.5 md:bottom-1 h-[58%] rounded-[6px] overflow-hidden pointer-events-none ${
              showArcering ? 'blender-arcering-active' : 'opacity-0 scale-x-0'
            }`}
          >
            <svg
              className={`absolute -left-16 top-0 w-[calc(100%+160px)] h-full ${
                showArcering ? 'blender-hatch-spin' : ''
              }`}
              preserveAspectRatio="none"
            >
              <defs>
                <pattern
                  id="achttien-mint-arcering"
                  width="16"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="16" height="32" fill="#4CE5A3" fillOpacity="0.42" />
                  <line
                    x1="-16"
                    y1="32"
                    x2="0"
                    y2="0"
                    stroke="#4CE5A3"
                    strokeWidth="7.5"
                  />
                  <line
                    x1="0"
                    y1="32"
                    x2="16"
                    y2="0"
                    stroke="#4CE5A3"
                    strokeWidth="7.5"
                  />
                  <line
                    x1="16"
                    y1="32"
                    x2="32"
                    y2="0"
                    stroke="#4CE5A3"
                    strokeWidth="7.5"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#achttien-mint-arcering)" />
            </svg>
          </span>

          <h2 className="relative z-10 font-display text-headline-lg-mobile md:text-display-lg text-electric-cobalt text-balance px-1">
            Strategisch creatief collectief
          </h2>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-page-margin gap-y-gutter-xl">
        {members.map((member) => (
          <article key={member.id} className="group">
            <button
              type="button"
              onClick={() => onSelectMember(member)}
              className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cobalt rounded-md cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-md bg-deep-navy aspect-square mb-gutter-md">
                <SafeImage
                  src={member.imageUrl}
                  alt={member.imageAlt}
                  fallbackLabel={member.title}
                  fallbackBgClass="bg-deep-navy text-white"
                  className="w-full h-full object-cover transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105"
                />
              </div>
              <div className="flex items-baseline justify-between gap-gutter-sm">
                <h3 className="font-title text-title-md text-light-on-surface group-hover:text-electric-cobalt transition-colors duration-150">
                  {member.title}
                </h3>
                <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap shrink-0">
                  {member.displayLabel}
                </span>
              </div>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
