import { useState } from 'react';
import { ImageAspectRatio } from '../data/venueData';

interface VenueImageProps {
  src: string;
  alt: string;
  title: string;
  aspectRatio: ImageAspectRatio;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

const ASPECT_CONFIG: Record<
  ImageAspectRatio,
  { containerClass: string; width: number; height: number }
> = {
  '16/9': {
    containerClass: 'aspect-[16/9]',
    width: 1600,
    height: 900,
  },
  '4/3': {
    containerClass: 'aspect-[4/3]',
    width: 1200,
    height: 900,
  },
};

export function VenueImage({
  src,
  alt,
  title,
  aspectRatio,
  className = '',
  imgClassName = '',
  priority = false,
}: VenueImageProps) {
  const [hasError, setHasError] = useState(false);
  const { containerClass, width, height } = ASPECT_CONFIG[aspectRatio];

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#E9E3D5] ${containerClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover object-center ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#19382B] via-[#214536] to-[#2C5543] p-6 text-center text-[#F7F4EC]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="mb-3 h-9 w-9 text-[#B88A44]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M8 38V22l16-11 16 11v16H8Z" />
            <path d="M19 38V27h10v11" />
            <path d="M4 38h40" />
          </svg>
          <p className="font-serif text-base font-medium tracking-wide text-[#F7F4EC]">
            {title}
          </p>
          <p className="mt-1 text-xs text-[#D6CEBE]">
            Ashish Garden · Pragati Vihar Colony, Chandausi
          </p>
        </div>
      )}
    </div>
  );
}
