export function ProductGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg" aria-busy="true" aria-label="Memuat menu martabak">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md animate-pulse"
        >
          <div className="aspect-[4/3] w-full rounded bg-surface-container-high" />
          <div className="h-5 w-28 rounded-full bg-surface-container-high" />
          <div className="h-6 w-3/4 rounded bg-surface-container-high" />
          <div className="h-4 w-full rounded bg-surface-container-low" />
          <div className="h-4 w-5/6 rounded bg-surface-container-low" />
          <div className="pt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-sm">
            <div className="flex justify-between">
              <div className="h-4 w-16 rounded bg-surface-container-low" />
              <div className="h-6 w-24 rounded bg-surface-container-high" />
            </div>
            <div className="h-11 w-full rounded bg-surface-container-high" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 5 }) {
  return (
    <div className="p-gutter-lg flex flex-col gap-gutter-md animate-pulse" aria-busy="true" aria-label="Memuat data tabel">
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <div key={rowIdx} className="grid gap-gutter-md" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {Array.from({ length: cols }).map((__, colIdx) => (
            <div key={colIdx} className="h-5 rounded bg-surface-container-high" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ icon = 'inbox', title, description, actionLabel, onAction }) {
  return (
    <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
      <span className="material-symbols-outlined text-headline-lg text-outline" aria-hidden="true">
        {icon}
      </span>
      <h3 className="font-headline text-headline-md text-primary">{title}</h3>
      {description && (
        <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-lg py-2.5 rounded-full transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ErrorState({ title = 'Gagal memuat data', message, onRetry }) {
  return (
    <div
      role="alert"
      className="bg-surface-container border border-error rounded-md p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
    >
      <div className="flex items-start gap-gutter-sm">
        <span className="material-symbols-outlined text-title-lg text-error shrink-0 mt-0.5" aria-hidden="true">
          error
        </span>
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-title text-title-md text-error">{title}</h3>
          <p className="font-body text-body-sm text-on-surface-variant">
            {message || 'Terjadi gangguan saat mengambil data dari server.'}
          </p>
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center gap-gutter-xs bg-surface-container-low text-primary border border-outline-variant font-label text-label-sm px-4 py-2.5 rounded-full hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            refresh
          </span>
          <span>Coba Lagi</span>
        </button>
      )}
    </div>
  );
}
