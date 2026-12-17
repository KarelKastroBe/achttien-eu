import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackBgClass?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackBgClass = 'bg-light-surface-container-low',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-gutter-md text-center ${fallbackBgClass} text-electric-cobalt`}
      >
        <span className="material-symbols-outlined text-headline-lg mb-gutter-xs" aria-hidden="true">
          auto_awesome
        </span>
        {fallbackLabel && (
          <span className="font-display text-title-md leading-tight">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
