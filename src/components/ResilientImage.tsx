import { useEffect, useRef, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export default function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#181615] text-[#E8E2D8] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-60"
        >
          <path
            d="M16 3L29 16L16 29L3 16L16 3Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M16 9L23 16L16 23L9 16L16 9Z"
            stroke="currentColor"
            strokeWidth="0.75"
          />
        </svg>
        <span className="font-editorial text-lg tracking-wide">
          {fallbackTitle || 'Maison Đức Hùng'}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`${className} transition-opacity duration-700 ease-maison ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
