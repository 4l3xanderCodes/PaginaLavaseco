import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
  ariaHidden?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'local_laundry_service',
  fallbackLabel,
  fallbackClassName = '',
  ariaHidden = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const isExternal = /^https?:\/\//i.test(src);

  if (hasError) {
    if (ariaHidden) {
      return null;
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-container via-surface-alt to-outline-variant/40 text-on-primary-container p-4 text-center ${fallbackClassName || className}`}
      >
        <span
          className="material-symbols-outlined text-headline-md text-primary"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="font-label text-label-md text-on-surface font-medium">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      // Solo en externos: evita bloqueos raros de referrer en algunos móviles
      referrerPolicy={isExternal ? 'no-referrer' : undefined}
      loading="eager"
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
