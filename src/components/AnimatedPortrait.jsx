import React, { useState, useRef, useEffect } from 'react';
import { User } from 'lucide-react';

export default function AnimatedPortrait({
  src,
  alt = "Kowsekhan K R",
  className = "",
  fallbackSrc = null,
  priority = false
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setIsLoaded(true);
    }
  }, [src]);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    if (fallbackSrc && src !== fallbackSrc) {
      if (imgRef.current) {
        imgRef.current.src = fallbackSrc;
      }
    } else {
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-2xl ${className}`}
        role="img"
        aria-label={alt}
      >
        <User className="w-16 h-16 opacity-40" />
      </div>
    );
  }

  return (
    <div className="relative inline-block w-full text-center">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={handleLoad}
        onError={handleError}
        className={`w-full h-auto object-contain transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
          isLoaded
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-3 scale-[0.98]'
        } ${className}`}
      />
    </div>
  );
}

