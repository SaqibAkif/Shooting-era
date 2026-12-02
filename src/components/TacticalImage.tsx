import { useState } from 'react';

interface TacticalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
  fallbackIcon?: string;
}

export function TacticalImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'shield',
}: TacticalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-high via-surface-container to-surface-dim text-on-surface-variant select-none ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-primary mb-2" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant px-2 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
