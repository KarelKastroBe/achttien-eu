import React, { useEffect, useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hallo@achttien.eu');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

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
        aria-labelledby="contact-modal-title"
        className="w-full max-w-lg rounded-lg bg-light-surface-container p-gutter-lg md:p-gutter-xl shadow-xl flex flex-col gap-gutter-md"
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <span className="inline-block rounded-full bg-punchy-mint text-on-punchy-mint px-gutter-md py-gutter-xs font-label text-label-sm mb-gutter-sm">
              Contact · Achttien
            </span>
            <h3
              id="contact-modal-title"
              className="font-headline text-headline-lg text-light-on-surface"
            >
              Start een nieuwe blend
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

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm rounded-md bg-light-surface-container-low px-gutter-md py-gutter-sm">
          <a
            href="mailto:hallo@achttien.eu"
            className="font-title text-title-md text-electric-cobalt hover:underline"
          >
            hallo@achttien.eu
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface shadow-sm hover:bg-punchy-mint hover:text-on-punchy-mint transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? 'Gekopieerd' : 'Kopieer adres'}</span>
          </button>
        </div>

        {submitted ? (
          <div className="rounded-md bg-punchy-mint/20 p-gutter-lg text-light-on-surface flex flex-col gap-gutter-sm">
            <p className="font-headline text-headline-md">
              Lekker bezig, {name}!
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Je bericht is klaargezet voor het collectief. We reageren binnen één werkdag vanuit de studio.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-gutter-sm self-start rounded-full bg-electric-cobalt text-on-electric-cobalt px-gutter-lg py-gutter-sm font-label text-label-lg cursor-pointer"
            >
              Terug naar portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Naam
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jouw naam of merk"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-electric-cobalt focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                E-mailadres
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="naam@bedrijf.eu"
                className="rounded-sm border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-electric-cobalt focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Wat gaan we blenden?
              </span>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Vertel kort iets over je merk, campagne of digitale product..."
                className="rounded-sm border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-electric-cobalt focus:outline-none resize-none"
              />
            </label>

            <button
              type="submit"
              className="self-end inline-flex items-center gap-gutter-sm rounded-full bg-electric-cobalt text-on-electric-cobalt px-gutter-xl py-gutter-sm font-label text-label-lg transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-cobalt cursor-pointer"
            >
              <span>Verstuur briefing</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_outward
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
