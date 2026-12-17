import {
  FILTER_OPTIONS,
  type PortfolioItem,
  type ProjectFilterCategory,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface PortfolioGridProps {
  activeFilter: ProjectFilterCategory;
  onFilterChange: (filter: ProjectFilterCategory) => void;
  items: PortfolioItem[];
  onSelectProject: (item: PortfolioItem) => void;
}

export function DuotoneOverlay({ variant }: { variant?: 'bram' | 'lotte' }) {
  if (variant === 'lotte') {
    return (
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 320 320"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M44 58L64 36L80 58L98 34L114 62"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M250 220L234 252H254L246 286L278 242H256L266 220H250Z"
          fill="#DE3730"
        />
        <circle cx="268" cy="58" r="14" stroke="#DE3730" strokeWidth="5" />
      </svg>
    );
  }

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M225 46L238 22L252 46L278 40L260 62L282 82L252 78L244 106L228 80L202 88L218 64L198 42L225 46Z"
        fill="#DE3730"
      />
      <path
        d="M36 252C62 232 88 268 118 244"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="52" cy="54" r="10" stroke="#FFFFFF" strokeWidth="5" />
    </svg>
  );
}

export function PortfolioGrid({
  activeFilter,
  onFilterChange,
  items,
  onSelectProject,
}: PortfolioGridProps) {
  const isAllMode = activeFilter === 'alles';

  return (
    <>
      {/* Floating Filter Bar */}
      <section
        id="werk"
        aria-label="Filter portfolio"
        className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-gutter-xl"
      >
        <div
          className="flex flex-wrap items-center justify-center gap-gutter-sm"
          role="group"
          aria-label="Categorieën"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterChange(option.id)}
                className={`inline-flex items-center rounded-full px-gutter-lg py-gutter-sm font-label text-label-lg transition-all duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-electric-cobalt text-on-electric-cobalt hover:scale-105'
                    : 'bg-light-surface-container text-light-on-surface shadow-sm hover:-translate-y-0.5 hover:bg-punchy-mint hover:text-on-punchy-mint'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Staggered Collage Portfolio Grid */}
      <section
        aria-label="Portfolio en Collectief"
        className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-section"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-page-margin gap-y-section items-start">
          {items.map((item) => {
            const hasCallouts = Boolean(item.calloutBefore || item.calloutAfter);
            const stagger = isAllMode && item.staggerClass ? item.staggerClass : '';

            const cardElement = (
              <article
                id={item.id === 'bram-vermeer' ? 'collectief' : undefined}
                key={hasCallouts ? undefined : item.id}
                className={`group cursor-pointer ${hasCallouts ? '' : stagger}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cobalt rounded-md cursor-pointer"
                >
                  <div
                    className={`relative overflow-hidden ${item.shapeClass} ${
                      item.isDuotone ? 'bg-deep-navy' : 'bg-light-surface-container-low'
                    } ${item.aspectClass} mb-gutter-md`}
                  >
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackLabel={item.title}
                      fallbackBgClass={
                        item.isDuotone
                          ? 'bg-deep-navy text-white'
                          : 'bg-light-surface-container-low'
                      }
                      className={
                        item.isDuotone
                          ? 'w-full h-full object-cover grayscale contrast-125 mix-blend-screen opacity-90 transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105'
                          : 'w-full h-full object-cover transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105'
                      }
                    />
                    {item.isDuotone && (
                      <DuotoneOverlay variant={item.duotoneVariant} />
                    )}
                  </div>
                  <div className="flex items-baseline justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-md text-light-on-surface group-hover:text-electric-cobalt transition-colors duration-150">
                      {item.title}
                    </h3>
                    <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap shrink-0">
                      {item.displayLabel}
                    </span>
                  </div>
                </button>
              </article>
            );

            if (!hasCallouts) {
              return cardElement;
            }

            return (
              <div key={item.id} className={`flex flex-col gap-gutter-xl ${stagger}`}>
                {item.calloutBefore && (
                  <aside className="rounded-lg bg-punchy-mint text-on-punchy-mint p-gutter-lg -rotate-2 self-start max-w-xs">
                    <div className="flex items-center gap-gutter-sm mb-gutter-xs">
                      {item.calloutBefore.icon && (
                        <span
                          className="material-symbols-outlined text-title-md"
                          aria-hidden="true"
                        >
                          {item.calloutBefore.icon}
                        </span>
                      )}
                      <p className="font-headline text-headline-md">
                        {item.calloutBefore.title}
                      </p>
                    </div>
                    <p className="font-body text-body-md">{item.calloutBefore.body}</p>
                  </aside>
                )}

                {cardElement}

                {item.calloutAfter && (
                  <aside className="rounded-lg bg-electric-cobalt text-on-electric-cobalt p-gutter-lg rotate-2 self-end max-w-xs">
                    <p className="font-headline text-headline-md">
                      {item.calloutAfter.title}
                    </p>
                    <p className="font-body text-body-md mt-gutter-xs">
                      {item.calloutAfter.body}
                    </p>
                  </aside>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
