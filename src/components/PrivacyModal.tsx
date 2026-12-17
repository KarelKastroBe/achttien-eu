import { useEffect } from 'react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
        aria-labelledby="privacy-modal-title"
        className="w-full max-w-xl rounded-lg bg-light-surface-container p-gutter-lg md:p-gutter-xl shadow-xl flex flex-col gap-gutter-md max-h-[85vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <span className="inline-block rounded-full bg-punchy-mint text-on-punchy-mint px-gutter-md py-gutter-xs font-label text-label-sm mb-gutter-sm">
              Achttien Collectief
            </span>
            <h3
              id="privacy-modal-title"
              className="font-headline text-headline-lg text-light-on-surface"
            >
              Cookie en privacy policy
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

        <div className="flex flex-col gap-gutter-md font-body text-body-md text-light-on-surface-variant leading-relaxed">
          <section className="flex flex-col gap-gutter-xs">
            <h4 className="font-title text-title-md text-light-on-surface">
              Verantwoordelijke
            </h4>
            <p>
              Achttien Creatief Collectief · Staakskenstraat 38, Negenduust · BTW{' '}
              <span className="tabular-nums">BE 0564 731 723</span> ·{' '}
              <a
                href="tel:+32486996896"
                className="text-electric-cobalt hover:underline tabular-nums"
              >
                +32 486 99 68 96
              </a>{' '}
              ·{' '}
              <a
                href="mailto:hallo@achttien.eu"
                className="text-electric-cobalt hover:underline"
              >
                hallo@achttien.eu
              </a>
            </p>
          </section>

          <section className="flex flex-col gap-gutter-xs">
            <h4 className="font-title text-title-md text-light-on-surface">
              Persoonsgegevens
            </h4>
            <p>
              Wanneer je contact met ons opneemt via e-mail of het contactformulier, gebruiken
              we je gegevens uitsluitend om je vraag of briefing te beantwoorden. We verkopen
              of delen je gegevens nooit met derden.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-xs">
            <h4 className="font-title text-title-md text-light-on-surface">
              Cookies
            </h4>
            <p>
              Deze website gebruikt alleen strikt noodzakelijke functionele technieken om de
              pagina vlot te laten werken en plaatst geen tracking- of advertentiecookies.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-xs">
            <h4 className="font-title text-title-md text-light-on-surface">
              Jouw rechten
            </h4>
            <p>
              Je hebt altijd recht op inzage, verbetering of verwijdering van je gegevens.
              Stuur daarvoor een bericht naar{' '}
              <a
                href="mailto:hallo@achttien.eu"
                className="text-electric-cobalt hover:underline"
              >
                hallo@achttien.eu
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
