import { Layers } from 'lucide-react';
import { useState } from 'react';

interface SafeMediaProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectClass?: string;
}

export function SafeMedia({
  src,
  alt,
  className = '',
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
}: SafeMediaProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#ECE8DF] border border-[#E3DFD7] flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(0,102,204,0.14), transparent 55%), radial-gradient(circle at 80% 80%, rgba(20,20,19,0.08), transparent 55%)',
          }}
        />
        <Layers className="w-7 h-7 text-[#5C5A55] mb-3 relative z-10" aria-hidden="true" />
        <p className="font-display text-base font-semibold text-[#141413] relative z-10 max-w-xs">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
