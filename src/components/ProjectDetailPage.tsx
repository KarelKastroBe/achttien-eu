import { useEffect, useState } from 'react';
import { type PortfolioItem } from '../data/portfolioData';
import { ProjectVideoPlayer } from './ProjectVideoPlayer';
import { SafeImage } from './SafeImage';

interface ProjectDetailPageProps {
  project: PortfolioItem;
  previousProject: PortfolioItem;
  nextProject: PortfolioItem;
  onBack: () => void;
  onSelectProject: (item: PortfolioItem) => void;
}

export function ProjectDetailPage({
  project,
  previousProject,
  nextProject,
  onBack,
  onSelectProject,
}: ProjectDetailPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const caseStudy = project.caseStudy;
  const gallery = caseStudy?.gallery ?? [];

  useEffect(() => {
    setLightboxIndex(null);
  }, [project.id]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + gallery.length) % gallery.length
        );
      }
      if (e.key === 'ArrowRight' && gallery.length > 1) {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx + 1) % gallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, gallery.length]);

  const tags = caseStudy?.tags ?? [project.tag, ...project.disciplines];

  return (
    <article className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-lg pb-section">
      {/* Top back navigation */}
      <div className="mb-gutter-xl">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-gutter-sm rounded-full bg-light-surface-container text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-lg shadow-sm transition-all duration-150 ease-out hover:-translate-x-0.5 hover:bg-electric-cobalt hover:text-on-electric-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span>Terug naar alle projecten</span>
        </button>
      </div>

      {/* Grote Hero bovenaan met titel en tags */}
      <header className="flex flex-col gap-gutter-lg pb-section">
        {/* Clean unboxed metadata tags with typographic separators */}
        <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs font-label text-label-lg text-light-on-surface-variant">
          {tags.map((tag, idx) => (
            <span key={tag} className="inline-flex items-center gap-gutter-sm">
              {idx > 0 && (
                <span aria-hidden="true" className="text-electric-cobalt">
                  ·
                </span>
              )}
              <span className={idx === 0 ? 'text-electric-cobalt' : ''}>{tag}</span>
            </span>
          ))}
        </div>

        <div className="max-w-4xl">
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-electric-cobalt text-balance">
            {project.title}
          </h1>
        </div>

        <p className="font-body text-title-md text-light-on-surface-variant max-w-3xl leading-relaxed">
          {caseStudy?.lead ?? project.summary}
        </p>

        {/* Clean project metadata strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Klant
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              {project.client}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Jaar
            </span>
            <span className="font-title text-title-md text-light-on-surface tabular-nums">
              {project.year}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Aanpak
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              {project.disciplines.join(' · ')}
            </span>
          </div>
        </div>

        {/* Grote Hero Visual */}
        <div className="mt-gutter-md overflow-hidden rounded-lg bg-light-surface-container-low aspect-[16/9] shadow-sm">
          <SafeImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackLabel={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      {/* Copy & Titels secties */}
      {caseStudy && (
        <section
          aria-label="Projectverhaal"
          className="flex flex-col gap-section pb-section"
        >
          {caseStudy.sections.map((section, idx) => (
            <div
              key={section.heading}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-page-margin items-start"
            >
              <div className="lg:col-span-4">
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  {section.heading}
                </h2>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-gutter-md max-w-2xl">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="font-body text-body-md md:text-[16px] text-light-on-surface-variant leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}

                {/* Playful Achttien sticker quote after the first section */}
                {idx === 0 && (
                  <aside
                    className={`mt-gutter-lg rounded-lg p-gutter-lg md:p-gutter-xl max-w-xl ${
                      caseStudy.pullQuote.variant === 'mint'
                        ? 'bg-punchy-mint text-on-punchy-mint -rotate-1'
                        : 'bg-electric-cobalt text-on-electric-cobalt rotate-1'
                    }`}
                  >
                    <p className="font-headline text-headline-md mb-gutter-xs">
                      {caseStudy.pullQuote.title}
                    </p>
                    <p className="font-body text-body-md leading-relaxed">
                      {caseStudy.pullQuote.body}
                    </p>
                  </aside>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Afbeeldingsgalerij */}
      {gallery.length > 0 && (
        <section aria-label="Afbeeldingsgalerij" className="pb-section">
          <div className="mb-gutter-xl">
            <h2 className="font-display text-headline-lg-mobile md:text-display-lg text-electric-cobalt">
              In beeld
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
            {gallery.map((item, idx) => {
              const colSpan =
                item.layout === 'wide' ? 'md:col-span-12' : 'md:col-span-6';
              const aspect =
                item.layout === 'wide'
                  ? 'aspect-[16/9]'
                  : item.layout === 'tall'
                    ? 'aspect-[4/5]'
                    : 'aspect-[4/3]';
              const stagger = idx === 2 ? 'md:mt-gutter-xl' : '';

              return (
                <figure key={`${item.url}-${idx}`} className={`${colSpan} ${stagger} group`}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Vergroot afbeelding: ${item.alt}`}
                    className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cobalt rounded-md cursor-pointer"
                  >
                    <div
                      className={`overflow-hidden rounded-md bg-light-surface-container-low ${aspect} mb-gutter-sm`}
                    >
                      <SafeImage
                        src={item.url}
                        alt={item.alt}
                        fallbackLabel={project.title}
                        className="w-full h-full object-cover transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="font-label text-label-sm text-light-on-surface-variant flex items-center justify-between gap-gutter-sm">
                      <span>{item.caption}</span>
                      <span
                        className="material-symbols-outlined text-title-md text-electric-cobalt opacity-70 group-hover:opacity-100 transition-opacity shrink-0"
                        aria-hidden="true"
                      >
                        open_in_full
                      </span>
                    </figcaption>
                  </button>
                </figure>
              );
            })}
          </div>
        </section>
      )}

      {/* Video sectie */}
      {caseStudy?.video && (
        <section aria-label="Projectvideo" className="pb-section">
          <div className="mb-gutter-xl">
            <h2 className="font-display text-headline-lg-mobile md:text-display-lg text-electric-cobalt">
              In beweging
            </h2>
          </div>

          <ProjectVideoPlayer
            video={caseStudy.video}
            projectTitle={project.title}
          />
        </section>
      )}

      {/* Vorig / Volgend project navigatie onderaan */}
      <nav
        aria-label="Projectnavigatie"
        className="pt-section border-t border-light-outline-variant flex flex-col gap-gutter-xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <button
            type="button"
            onClick={() => onSelectProject(previousProject)}
            className="group flex items-center gap-gutter-md rounded-md bg-light-surface-container p-gutter-md shadow-sm text-left transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer"
          >
            <div className="w-20 h-20 rounded-sm overflow-hidden bg-light-surface-container-low shrink-0">
              <SafeImage
                src={previousProject.imageUrl}
                alt={previousProject.imageAlt}
                fallbackLabel={previousProject.title}
                className="w-full h-full object-cover transition-transform duration-[280ms] group-hover:scale-105"
              />
            </div>
            <div className="min-w-0">
              <span className="font-label text-label-sm text-light-on-surface-variant flex items-center gap-gutter-xs">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_back
                </span>
                Vorig project
              </span>
              <p className="font-title text-title-md text-light-on-surface group-hover:text-electric-cobalt transition-colors truncate">
                {previousProject.title}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="group flex items-center justify-between gap-gutter-md rounded-md bg-light-surface-container p-gutter-md shadow-sm text-right transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <span className="font-label text-label-sm text-light-on-surface-variant inline-flex items-center justify-end gap-gutter-xs">
                Volgend project
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
              <p className="font-title text-title-md text-light-on-surface group-hover:text-electric-cobalt transition-colors truncate">
                {nextProject.title}
              </p>
            </div>
            <div className="w-20 h-20 rounded-sm overflow-hidden bg-light-surface-container-low shrink-0">
              <SafeImage
                src={nextProject.imageUrl}
                alt={nextProject.imageAlt}
                fallbackLabel={nextProject.title}
                className="w-full h-full object-cover transition-transform duration-[280ms] group-hover:scale-105"
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Gallery Fullscreen Lightbox */}
      {lightboxIndex !== null && gallery[lightboxIndex] && (
        <div
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-canvas/85 backdrop-blur-sm p-gutter-lg"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={gallery[lightboxIndex].alt}
            className="w-full max-w-5xl flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between text-white">
              <span className="font-label text-label-sm text-white/80 tabular-nums">
                {lightboxIndex + 1} / {gallery.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Sluit afbeelding"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 text-white hover:bg-punchy-mint hover:text-on-punchy-mint transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-punchy-mint"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="relative overflow-hidden rounded-lg bg-on-canvas max-h-[75vh] flex items-center justify-center">
              <SafeImage
                src={gallery[lightboxIndex].url}
                alt={gallery[lightboxIndex].alt}
                fallbackLabel={project.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md text-white">
              <p className="font-body text-body-md text-white/85">
                {gallery[lightboxIndex].caption}
              </p>

              {gallery.length > 1 && (
                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + gallery.length) % gallery.length
                      )
                    }
                    aria-label="Vorige afbeelding"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 text-white hover:bg-punchy-mint hover:text-on-punchy-mint transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_back
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % gallery.length)
                    }
                    aria-label="Volgende afbeelding"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/15 text-white hover:bg-punchy-mint hover:text-on-punchy-mint transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
