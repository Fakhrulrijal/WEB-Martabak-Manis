import { useEffect, useState } from 'react';

export function FoodImage({
  src,
  alt,
  width,
  height,
  className = '',
  fetchPriority,
  placeholderLabel,
}) {
  const [hasError, setHasError] = useState(!src);

  useEffect(() => {
    setHasError(!src);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-gutter-xs bg-surface-container-low text-primary/70 p-gutter-md text-center ${className}`}
      >
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container">
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            bakery_dining
          </span>
        </span>
        <span className="font-label text-label-sm text-on-surface-variant line-clamp-2">
          {placeholderLabel || alt}
        </span>
      </div>
    );
  }

  const extraProps = fetchPriority ? { fetchpriority: fetchPriority } : {};

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      onError={() => setHasError(true)}
      className={className}
      {...extraProps}
    />
  );
}
