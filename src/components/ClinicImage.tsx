import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export function ClinicImage({
  src,
  alt,
  className = 'w-full h-48 object-cover',
  fallbackIcon = 'local_hospital',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-secondary-container/40 text-light-primary ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-light-secondary" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="px-4 text-center font-label text-label-sm text-light-on-surface-variant">
          {alt}
        </span>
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
