import React, { useEffect, useState } from 'react';

interface HeaderProps {
  onNavigateHome: () => void;
  onNavigateWork: () => void;
  onNavigateCollectief: () => void;
  onMixClick: () => void;
}

export function Header({
  onNavigateHome,
  onNavigateWork,
  onNavigateCollectief,
  onMixClick,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobileMenuOpen]);

  const handleScrollLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    afterAction?: () => void
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (afterAction) afterAction();

    const scrollToTarget = () => {
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return true;
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return true;
      }
      return false;
    };

    requestAnimationFrame(() => {
      if (!scrollToTarget()) {
        window.setTimeout(scrollToTarget, 60);
      }
    });
  };

  const handleMixAction = () => {
    setIsMobileMenuOpen(false);
    onMixClick();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-light-surface/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-sm md:py-gutter-md flex items-center justify-between gap-gutter-md">
        {/* Left: Electric cobalt blue logo mark without background circle */}
        <a
          href="#top"
          onClick={(e) => handleScrollLink(e, 'top', onNavigateHome)}
          aria-label="Achttien home"
          className="group inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-cobalt shrink-0"
        >
          <svg
            viewBox="36 30 122 122"
            className="w-12 h-12 sm:w-14 sm:h-14 md:w-[90px] md:h-[90px] transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 group-hover:-rotate-3"
            aria-hidden="true"
          >
            <path
              fill="#002fe4"
              d="M138,78.7c.6-.1,1.1-.4,1.7-.9l-1.5-9.5-1,4.3c-1.4,5.8-.2,6.3.8,6.1M93.4,94.6c2.4-.4,4.7,1.3,5.1,3.7.4,2.4-1.3,4.7-3.7,5.1-2.4.4-4.7-1.3-5.1-3.7s1.3-4.7,3.7-5.1M147.7,126.8l-1.3-8.3c-.5.2-1.1.4-1.7.5-4.9.8-7.6-2.7-5.5-11.6l.4-1.9c.5-2.4,1-4.3.9-5.1-.1-.7-.7-1-1.4-.8-1.1.2-3.2,1.6-4.8,4.2l-3.9,16.8-7.6,1.2.8-3.5h0c-2.6,2.8-6.2,5-10.8,5.7-5.8.9-9.3-1-10.6-5v-.1c-2.4,4.3-5.5,7.6-9.3,8.2-2.8.5-5.4-.7-6.2-4.1h0c-2.2,3.4-5.1,5.9-8.6,6.5-4.7.7-8.2-2.3-6.1-11.4l3.3-14.1-3.9.6,1-4,3.9-.6,1.9-8.4s3.1,3.3,6.9,2.4c-.5,2.2-1.3,4.8-1.3,4.8l3.2-.7-1,4-3.2.7-3.5,15.5c-1.4,5.8-.2,6.3.8,6.1,2.3-.4,4.9-4.1,7.3-10.2h0l1.9-7.9,7.6-1.2-2.6,10.9c-1.3,5.8-.4,6.3.4,6.2,1.9-.3,4.6-4,7-10.2v-.1c.9-6.1,4.5-13.3,12.2-14.5,5.4-.9,10.5,1.9,8.5,9.3-1.3,4.6-4.7,8-13.6,8.2,0,0-.6,5.2,5.4,4.2,4.7-.8,9.3-4.6,11.7-10.9l2.9-12.6,7.6-1.2-.6,2.7c.2-.3,2.8-3.2,6.4-4.1l-1.8-11c-1.3.9-2.8,1.6-4.4,1.9-3.1.5-5.6-.6-6.4-4h0c-2.2,3.4-4.9,5.8-8.4,6.3-4.9.8-7.5-2.8-5.4-11.7l.4-1.9c.5-2.5,1-4.3.9-5.1-.1-.7-.7-1-1.5-.8-1.1.2-3.2,1.6-4.8,4.2l-3.9,16.8-7.6,1.3.8-3.5c-2.6,2.8-6.1,5-10.7,5.7-5.8.9-9.3-1.1-10.7-5.1h0c-2.4,4.4-5.5,7.6-9.6,8.3-4.9.8-6.2-3.1-6.2-3.1,0,0-2.7,4.5-6.8,5.1-3.6.6-5.8-2-6.4-5.4-.8-5.1.9-20.3,10-21.7,4.6-.7,6.3,3,6.3,3l.8-3.4,7.6-1.2-3.6,15.5c-1.3,5.7-.4,6.3.5,6.2,1.9-.3,4.6-4.1,7-10.4.9-6.1,4.5-13.2,12.1-14.4,6.7-1.1,10.6,3.2,7.9,11.9l-7.6,1.2c1.8-6,1.8-7.3.3-7-4.1.6-6.1,9.7-5.6,12.9.5,3.1,3.7,3.1,5.4,2.8,4.6-.7,9.1-4.5,11.6-10.6l.2-.5,5.2-22.3,7.6-1.2-2.9,12.7s3.1-3.7,7.3-4.4c3-.5,4.8.9,5.2,3.4.2,1.3,0,3-.6,5.6l-1.4,6c-1.3,5.8-.3,6.3.5,6.2,1.8-.3,4.5-3.9,6.8-9.9l.1-.4,2.9-12.5-3.9.6,1-4,3.9-.6,1.1-4.5-1.2-7.3c-9.4-6.4-20.8-10.2-33.1-10.2-32.7-.2-59.1,26.2-59.1,58.7s26.4,58.8,58.9,58.8c19.1,0,36.1-9.1,46.8-23.2M114.5,103.4c-3.5.6-5.1,7.1-5.1,7.1,4.5.1,5.6-2.2,6.2-4.5.4-1.5.5-2.8-1.1-2.6M62.9,85.7l1.9-8.1s-.5-2.7-2.6-2.3c-3.8.6-5.9,10-5.4,13.1.2,1.2.8,1.7,1.8,1.5,2.6-.5,4.3-4.2,4.3-4.2"
            />
          </svg>
        </a>

        {/* Desktop navigation: clean floating pill buttons */}
        <nav
          aria-label="Hoofdnavigatie"
          className="hidden md:flex items-center justify-end gap-gutter-sm"
        >
          <a
            href="#werk"
            onClick={(e) => handleScrollLink(e, 'werk', onNavigateWork)}
            className="inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-lg shadow-sm transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-electric-cobalt hover:text-on-electric-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt whitespace-nowrap shrink-0"
          >
            Werk
          </a>

          <a
            href="#collectief"
            onClick={(e) => handleScrollLink(e, 'collectief', onNavigateCollectief)}
            className="inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-lg shadow-sm transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-electric-cobalt hover:text-on-electric-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt whitespace-nowrap shrink-0"
          >
            Collectief
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScrollLink(e, 'contact')}
            className="inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-lg shadow-sm transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-electric-cobalt hover:text-on-electric-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt whitespace-nowrap shrink-0"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={handleMixAction}
            className="inline-flex items-center gap-gutter-sm rounded-full bg-punchy-mint text-on-punchy-mint px-gutter-lg py-gutter-sm font-label text-label-lg transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-2 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              blender
            </span>
            <span>Mix iets nieuws</span>
          </button>
        </nav>

        {/* Mobile controls: compact Mix pill + clean menu toggle on a single row */}
        <div className="flex md:hidden items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={handleMixAction}
            className="inline-flex items-center gap-1.5 rounded-full bg-punchy-mint text-on-punchy-mint px-4 h-11 font-label text-label-lg active:scale-95 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              blender
            </span>
            <span>Mix</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMobileMenuOpen ? 'Sluit menu' : 'Open menu'}
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full shadow-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer ${
              isMobileMenuOpen
                ? 'bg-electric-cobalt text-on-electric-cobalt'
                : 'bg-light-surface-container text-light-on-surface hover:bg-electric-cobalt hover:text-on-electric-cobalt'
            }`}
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile full-width dropdown sheet + subtle backdrop */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute left-0 right-0 top-full z-40">
          <button
            type="button"
            aria-label="Sluit menu"
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute inset-x-0 top-0 h-[100dvh] bg-deep-navy/25 backdrop-blur-[2px] cursor-pointer"
          />

          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobiele navigatie"
            className="relative z-10 border-t border-light-on-surface/10 bg-light-surface px-gutter-lg pt-gutter-lg pb-gutter-xl shadow-xl"
          >
            <div className="flex flex-col gap-gutter-sm">
              <a
                href="#werk"
                onClick={(e) => handleScrollLink(e, 'werk', onNavigateWork)}
                className="flex items-center justify-between rounded-md bg-light-surface-container px-gutter-lg py-gutter-md font-display text-headline-md text-electric-cobalt active:bg-electric-cobalt active:text-on-electric-cobalt transition-colors duration-150"
              >
                <span>Werk</span>
                <span className="material-symbols-outlined text-[22px] opacity-70" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <a
                href="#collectief"
                onClick={(e) => handleScrollLink(e, 'collectief', onNavigateCollectief)}
                className="flex items-center justify-between rounded-md bg-light-surface-container px-gutter-lg py-gutter-md font-display text-headline-md text-electric-cobalt active:bg-electric-cobalt active:text-on-electric-cobalt transition-colors duration-150"
              >
                <span>Collectief</span>
                <span className="material-symbols-outlined text-[22px] opacity-70" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScrollLink(e, 'contact')}
                className="flex items-center justify-between rounded-md bg-light-surface-container px-gutter-lg py-gutter-md font-display text-headline-md text-electric-cobalt active:bg-electric-cobalt active:text-on-electric-cobalt transition-colors duration-150"
              >
                <span>Contact</span>
                <span className="material-symbols-outlined text-[22px] opacity-70" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <button
                type="button"
                onClick={handleMixAction}
                className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm rounded-full bg-punchy-mint text-on-punchy-mint px-gutter-lg py-gutter-md font-label text-label-lg cursor-pointer active:scale-[0.98] transition-transform duration-150"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  blender
                </span>
                <span>Mix iets nieuws</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
