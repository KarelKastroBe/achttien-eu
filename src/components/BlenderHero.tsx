import { useEffect, useRef, useState } from 'react';
import {
  BLENDER_IMAGE_URL,
  BLEND_RECIPES,
  COLLECTIVE_MEMBERS,
  HERO_BLEND_BATCHES,
  PORTFOLIO_ITEMS,
  type PortfolioItem,
} from '../data/portfolioData';
import { DuotoneOverlay } from './PortfolioGrid';
import { SafeImage } from './SafeImage';

export type IntroPhase = 'solo' | 'blending' | 'revealed';

interface BlenderHeroProps {
  introPhase: IntroPhase;
  blendTriggerCount: number;
  onBlend: () => void;
  recipeIndex: number;
  onSelectProject: (item: PortfolioItem) => void;
  onHoverThumbnailChange?: (isHovered: boolean) => void;
}

const ALL_HERO_ITEMS: PortfolioItem[] = [...PORTFOLIO_ITEMS, ...COLLECTIVE_MEMBERS];

export function BlenderHero({
  introPhase,
  blendTriggerCount,
  onBlend,
  recipeIndex,
  onSelectProject,
  onHoverThumbnailChange,
}: BlenderHeroProps) {
  const [isBlending, setIsBlending] = useState(false);
  const [burstRunId, setBurstRunId] = useState(0);
  const timerRef = useRef<number | null>(null);

  const isRevealed = introPhase === 'revealed';
  const activeBatch = HERO_BLEND_BATCHES[recipeIndex % HERO_BLEND_BATCHES.length];
  const [leftProject, centerProject, rightProject] = activeBatch.projectIds.map((id) =>
    ALL_HERO_ITEMS.find((item) => item.id === id)
  );
  const [topLeftWord, topRightWord, midLeftWord] = activeBatch.words;

  useEffect(() => {
    if (introPhase !== 'blending' && blendTriggerCount === 0) return;

    setIsBlending(false);
    const raf = requestAnimationFrame(() => {
      setIsBlending(true);
      if (blendTriggerCount > 0) {
        setBurstRunId((prev) => prev + 1);
      }
    });

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setIsBlending(false);
    }, 460);

    return () => {
      cancelAnimationFrame(raf);
    };
  }, [introPhase, blendTriggerCount]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const burstClass = !isRevealed
    ? 'opacity-0 pointer-events-none'
    : burstRunId === 0
      ? 'is-erupting'
      : 'is-bursting';

  const renderCutoutContent = (item: PortfolioItem) => (
    <>
      <SafeImage
        src={item.imageUrl}
        alt={`${item.title} thumbnail`}
        fallbackLabel={item.title}
        fallbackBgClass={
          item.isDuotone ? 'bg-deep-navy text-white' : 'bg-light-surface-container-low'
        }
        className={
          item.isDuotone
            ? 'w-full h-full object-cover grayscale contrast-125 mix-blend-screen opacity-90'
            : 'w-full h-full object-cover'
        }
      />
      {item.isDuotone && <DuotoneOverlay variant={item.duotoneVariant} />}
    </>
  );

  return (
    <section
      aria-label="Interactieve Blender Hero"
      className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-lg pb-section"
    >
      <div className="relative flex flex-col items-center justify-center pt-section pb-gutter-xl">
        {/* SVG filter to lift white and near-white/light-gray studio backdrop pixels to pure white for seamless multiply knockout */}
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          className="absolute w-0 h-0 pointer-events-none"
        >
          <defs>
            <filter id="blender-bg-knockout" colorInterpolationFilters="sRGB">
              <feComponentTransfer>
                <feFuncR
                  type="table"
                  tableValues="0 0.05 0.1 0.15 0.2 0.25 0.3 0.35 0.4 0.45 0.5 0.55 0.6 0.66 0.72 0.79 0.87 0.96 1 1 1"
                />
                <feFuncG
                  type="table"
                  tableValues="0 0.05 0.1 0.15 0.2 0.25 0.3 0.35 0.4 0.45 0.5 0.55 0.6 0.66 0.72 0.79 0.87 0.96 1 1 1"
                />
                <feFuncB
                  type="table"
                  tableValues="0 0.05 0.1 0.15 0.2 0.25 0.3 0.35 0.4 0.45 0.5 0.55 0.6 0.66 0.72 0.79 0.87 0.96 1 1 1"
                />
              </feComponentTransfer>
            </filter>
          </defs>
        </svg>

        {/* Bursting Collage Stage above and around the top of the blender */}
        <div
          id="hero-burst-stage"
          className="relative w-full max-w-4xl min-h-[480px] flex items-end justify-center"
        >
          {isRevealed && (
            <div key={burstRunId} className="contents">
              {/* Floating Display Word: top left burst */}
              <div
                style={{ animationDelay: '0ms' }}
                className={`burst-item ${burstClass} absolute top-4 left-4 md:left-16 -rotate-6 select-none pointer-events-none`}
              >
                <span className="font-display text-display-lg-mobile md:text-display-lg text-electric-cobalt tracking-tight">
                  {topLeftWord}
                </span>
              </div>

              {/* Floating Display Word: top right burst */}
              <div
                style={{ animationDelay: '35ms' }}
                className={`burst-item ${burstClass} absolute top-2 right-4 md:right-12 rotate-6 select-none pointer-events-none`}
              >
                <span className="font-display text-display-lg-mobile md:text-display-lg text-deep-navy tracking-tight">
                  {topRightWord}
                </span>
              </div>

              {/* Floating Display Word: mid-left burst */}
              <div
                style={{ animationDelay: '65ms' }}
                className={`burst-item ${burstClass} hidden sm:block absolute top-40 left-8 md:left-28 rotate-3 select-none pointer-events-none`}
              >
                <span className="font-display text-headline-lg text-electric-cobalt">
                  {midLeftWord}
                </span>
              </div>

              {/* Floating Cutout Thumbnail 1 (top-center-left) */}
              {leftProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(leftProject)}
                  onMouseEnter={() => onHoverThumbnailChange?.(true)}
                  onMouseLeave={() => onHoverThumbnailChange?.(false)}
                  aria-label={`Bekijk project ${leftProject.title}`}
                  title={leftProject.title}
                  style={{ animationDelay: '90ms' }}
                  className={`burst-item ${burstClass} absolute top-14 left-1/4 -translate-x-1/2 -rotate-12 w-24 h-28 md:w-28 md:h-36 rounded-md overflow-hidden shadow-md ${
                    leftProject.isDuotone ? 'bg-deep-navy' : 'bg-light-surface-container'
                  } transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer`}
                >
                  {renderCutoutContent(leftProject)}
                </button>
              )}

              {/* Floating Cutout Thumbnail 2 (circular, top-center) */}
              {centerProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(centerProject)}
                  onMouseEnter={() => onHoverThumbnailChange?.(true)}
                  onMouseLeave={() => onHoverThumbnailChange?.(false)}
                  aria-label={`Bekijk project ${centerProject.title}`}
                  title={centerProject.title}
                  style={{ animationDelay: '120ms' }}
                  className={`burst-item ${burstClass} absolute top-0 left-1/2 -translate-x-1/2 rotate-6 w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden shadow-md ${
                    centerProject.isDuotone ? 'bg-deep-navy' : 'bg-light-surface-container'
                  } transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer`}
                >
                  {renderCutoutContent(centerProject)}
                </button>
              )}

              {/* Floating Cutout Thumbnail 3 (top-center-right) */}
              {rightProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(rightProject)}
                  onMouseEnter={() => onHoverThumbnailChange?.(true)}
                  onMouseLeave={() => onHoverThumbnailChange?.(false)}
                  aria-label={`Bekijk project ${rightProject.title}`}
                  title={rightProject.title}
                  style={{ animationDelay: '150ms' }}
                  className={`burst-item ${burstClass} absolute top-16 right-1/4 translate-x-1/2 rotate-12 w-24 h-24 md:w-28 md:h-28 rounded-md overflow-hidden shadow-md ${
                    rightProject.isDuotone ? 'bg-deep-navy' : 'bg-light-surface-container'
                  } transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer`}
                >
                  {renderCutoutContent(rightProject)}
                </button>
              )}

              {/* Quirky Graphic Icons (inline SVG doodles bursting around the blender) */}
              <svg
                style={{ animationDelay: '175ms' }}
                className={`burst-item ${burstClass} absolute top-28 left-12 md:left-40 w-10 h-10 text-punchy-mint -rotate-12 pointer-events-none`}
                viewBox="0 0 48 48"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M24 2L28.8 17.2L44 12L33.2 24L44 36L28.8 30.8L24 46L19.2 30.8L4 36L14.8 24L4 12L19.2 17.2L24 2Z" />
              </svg>

              <svg
                style={{ animationDelay: '200ms' }}
                className={`burst-item ${burstClass} absolute top-36 right-10 md:right-36 w-12 h-12 text-electric-cobalt rotate-12 pointer-events-none`}
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M8 40C16 20 26 48 34 24C42 4 50 38 58 18" />
              </svg>

              <svg
                style={{ animationDelay: '225ms' }}
                className={`burst-item ${burstClass} hidden md:block absolute bottom-24 left-24 w-11 h-11 text-sticker-red -rotate-6 pointer-events-none`}
                viewBox="0 0 48 48"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M26 4L10 26H23L20 44L38 21H25L26 4Z" />
              </svg>

              {/* Tilted Sticker: "Klik om te blenden" */}
              <button
                type="button"
                onClick={onBlend}
                style={{ animationDelay: '250ms' }}
                className={`burst-item ${burstClass} absolute top-36 md:top-32 right-6 md:right-24 z-20 inline-flex items-center gap-gutter-xs rounded-full bg-punchy-mint text-on-punchy-mint px-gutter-lg py-gutter-sm font-label text-label-lg -rotate-6 shadow-sm transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:rotate-0 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer whitespace-nowrap`}
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  bolt
                </span>
                <span>Klik om te blenden</span>
              </button>
            </div>
          )}

          {/* Iconic Electric Blue Translucent 3D Blender — non-isolated multiply blends background away seamlessly */}
          <button
            type="button"
            onClick={onBlend}
            aria-label="Klik op de blender om een nieuwe creatieve mix te maken"
            className={`relative mt-section group cursor-pointer bg-transparent mix-blend-multiply focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-electric-cobalt rounded-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isRevealed ? 'scale-100 translate-y-0' : 'scale-105 -translate-y-4'
            }`}
          >
            <div className={isBlending || introPhase === 'blending' ? 'is-blending' : ''}>
              <SafeImage
                src={BLENDER_IMAGE_URL}
                alt="Achttien elektrische blauwe 3D blender met mintgroene splash sticker"
                fallbackLabel="Achttien Blender"
                fallbackBgClass="bg-electric-cobalt/10 rounded-lg min-h-[280px] min-w-[240px]"
                className="w-64 md:w-80 h-auto object-contain [filter:url(#blender-bg-knockout)] transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105"
              />
            </div>
          </button>
        </div>

        {/* Interactive Blend Recipe Readout */}
        <div
          className={`mt-gutter-lg flex flex-col items-center gap-gutter-sm text-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isRevealed
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={onBlend}
            tabIndex={isRevealed ? 0 : -1}
            className="inline-flex items-center gap-gutter-sm rounded-full bg-light-surface-container px-gutter-lg py-gutter-xs shadow-sm transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-electric-cobalt text-title-md"
              aria-hidden="true"
            >
              auto_awesome
            </span>
            <span className="font-body text-body-md text-light-on-surface">
              {BLEND_RECIPES[recipeIndex]}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
