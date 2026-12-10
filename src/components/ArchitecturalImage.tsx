import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAECEF] to-[#D8DDE3] text-[#4A5568] p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 mb-3 opacity-60" strokeWidth={1.5} />
        <span className="font-display text-sm font-medium text-[#111315]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
