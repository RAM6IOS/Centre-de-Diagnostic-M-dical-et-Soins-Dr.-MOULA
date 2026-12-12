import { useState } from 'react';
import { CLINIC_IMAGES } from '../data/clinicData';

interface ClinicLogoProps {
  size?: 'sm' | 'md';
}

export function ClinicLogo({ size = 'md' }: ClinicLogoProps) {
  const [hasError, setHasError] = useState(false);
  const dims = size === 'sm' ? 'h-10 w-10' : 'h-11 w-11';

  if (hasError) {
    return (
      <span
        className={`inline-flex ${dims} shrink-0 items-center justify-center rounded-full border border-light-outline-variant bg-brand-sage-teal text-light-on-primary font-headline text-label-lg`}
        aria-hidden="true"
      >
        CM
      </span>
    );
  }

  return (
    <img
      src={CLINIC_IMAGES.logo}
      alt="Logo Centre Dr. MOULA"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${dims} shrink-0 rounded-full object-cover border border-light-outline-variant bg-light-surface`}
    />
  );
}
