import { useEffect } from 'react';
import { type PortfolioItem } from '../data/portfolioData';
import { DuotoneOverlay } from './PortfolioGrid';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

export function ProjectModal({
  project,
  onClose,
  onPrevious,
  onNext,
  hasMultiple,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple) onPrevious();
      if (e.key === 'ArrowRight' && hasMultiple) onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onPrevious, onNext, hasMultiple]);

  if (!project) return null;

  return (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-canvas/45 backdrop-blur-[2px] p-gutter-lg"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="w-full max-w-xl rounded-lg bg-light-surface-container p-gutter-lg md:p-gutter-xl shadow-xl flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <span className="inline-block rounded-full bg-punchy-mint text-on-punchy-mint px-gutter-md py-gutter-xs font-label text-label-sm mb-gutter-sm">
              {project.tag}
            </span>
            <h3
              id="modal-title"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sluit venster"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface transition-transform duration-150 ease-out hover:scale-105 hover:bg-punchy-mint hover:text-on-punchy-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div
          className={`relative overflow-hidden rounded-md ${
            project.category === 'collectief' || project.isDuotone
              ? 'bg-deep-navy aspect-square max-h-80 mx-auto w-full max-w-80'
              : 'bg-light-surface-container-low aspect-[16/10] w-full'
          }`}
        >
          <SafeImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackLabel={project.title}
            className={
              project.isDuotone
                ? 'w-full h-full object-cover grayscale contrast-125 mix-blend-screen opacity-90'
                : 'w-full h-full object-cover'
            }
          />
          {project.isDuotone && <DuotoneOverlay variant={project.duotoneVariant} />}
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm text-light-on-surface-variant">
          <span>{project.client}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{project.disciplines.join(' / ')}</span>
        </div>

        <p className="font-body text-body-md text-light-on-surface leading-relaxed">
          {project.summary}
        </p>

        {hasMultiple && (
          <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
            <button
              type="button"
              onClick={onPrevious}
              className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-150 hover:bg-electric-cobalt hover:text-on-electric-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span>Vorige</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-150 hover:bg-electric-cobalt hover:text-on-electric-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer"
            >
              <span>Volgende</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
