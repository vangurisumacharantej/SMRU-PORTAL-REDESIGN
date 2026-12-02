import { useState } from 'react';

type LogoSize = 'sm' | 'md' | 'lg' | 'xl';

const SIZE_CLASSES: Record<LogoSize, string> = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
  xl: 'h-16 w-16',
};

export function SmruLogo({
  size = 'md',
  className = '',
}: {
  size?: LogoSize;
  className?: string;
}) {
  const [imageMissing, setImageMissing] = useState(false);

  if (imageMissing) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-xl bg-brand-900 font-display text-xs font-bold tracking-wider text-white ring-1 ring-gold-500/40 ${SIZE_CLASSES[size]} ${className}`}
        aria-label="St. Mary's Rehabilitation University"
      >
        SMRU
      </div>
    );
  }

  return (
    <img
      src="/smru-logo.jpg"
      alt="St. Mary's Rehabilitation University logo"
      onError={() => setImageMissing(true)}
      className={`shrink-0 object-contain ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}
