import { useState } from 'react';

interface FooterProps {
  onOpenContact: () => void;
  onOpenPrivacy: () => void;
}

const SOCIAL_PROFILES = [
  { name: 'Instagram', handle: '@achttien.collectief' },
  { name: 'LinkedIn', handle: 'Achttien Creatief Collectief' },
  { name: 'Behance', handle: 'behance.net/achttien' },
] as const;

export function Footer({ onOpenContact, onOpenPrivacy }: FooterProps) {
  const [activeSocialNotice, setActiveSocialNotice] = useState<string | null>(null);

  const handleSocialClick = (name: string, handle: string) => {
    setActiveSocialNotice(`${name}: ${handle}`);
    window.setTimeout(() => {
      setActiveSocialNotice((current) =>
        current === `${name}: ${handle}` ? null : current
      );
    }, 3200);
  };

  return (
    <footer id="contact" className="w-full bg-electric-cobalt text-on-electric-cobalt">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-xl">
          <div className="max-w-2xl">
            <h2 className="font-display text-display-xl-mobile md:text-display-xl text-on-electric-cobalt text-balance">
              Klaar voor je eigen straffe blend?
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-gutter-md">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-gutter-sm rounded-full bg-punchy-mint text-on-punchy-mint px-gutter-xl py-gutter-md font-title text-title-md transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-2 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-electric-cobalt cursor-pointer whitespace-nowrap"
            >
              <span>hallo@achttien.eu</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_outward
              </span>
            </button>
          </div>
        </div>

        {/* Contactgegevens: Adres, E-mail en BTW-nummer */}
        <div className="pt-gutter-xl border-t border-on-electric-cobalt/20 grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-electric-cobalt/70">
              Adres
            </span>
            <address className="not-italic font-body text-body-md text-on-electric-cobalt">
              Staakskenstraat 38
              <br />
              Negenduust
            </address>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-electric-cobalt/70">
              GSM
            </span>
            <a
              href="tel:+32486996896"
              className="font-body text-body-md text-on-electric-cobalt hover:text-punchy-mint transition-colors duration-150 tabular-nums w-fit"
            >
              +32 486 99 68 96
            </a>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-electric-cobalt/70">
              BTW-nummer
            </span>
            <span className="font-body text-body-md text-on-electric-cobalt tabular-nums">
              BE 0564 731 723
            </span>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-on-electric-cobalt/20 flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm text-on-electric-cobalt">
            <span>© 2026 Achttien Collectief</span>
            <span aria-hidden="true" className="text-on-electric-cobalt/50">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-punchy-mint underline-offset-4 hover:underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-punchy-mint cursor-pointer"
            >
              Cookie en privacy policy
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg">
            {activeSocialNotice && (
              <span className="font-label text-label-sm text-punchy-mint">
                {activeSocialNotice}
              </span>
            )}
            {SOCIAL_PROFILES.map((social) => (
              <button
                key={social.name}
                type="button"
                onClick={() => handleSocialClick(social.name, social.handle)}
                className="font-label text-label-lg text-on-electric-cobalt hover:text-punchy-mint transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-punchy-mint cursor-pointer"
              >
                {social.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
