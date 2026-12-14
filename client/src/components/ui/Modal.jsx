import { useEffect } from 'react';

export function Modal({ isOpen, onClose, title, subtitle, closeLabel = 'Tutup dialog', children, maxWidth = 'max-w-lg' }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div
        className="fixed inset-0 bg-on-surface/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`relative z-10 w-full ${maxWidth} bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm gap-gutter-sm">
          <div className="flex flex-col">
            {subtitle && (
              <span className="font-label text-label-sm text-on-surface-variant">{subtitle}</span>
            )}
            <h2 id="modal-heading" className="font-headline text-headline-md text-primary tabular-nums">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-primary hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
