export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="/"
      className="flex min-h-11 items-center gap-2 text-primary"
      aria-label="GlobeTales home"
    >
      <img src="/brand/globe-compass.svg" alt="" className="size-9" />
      <span className={compact ? 'sr-only' : 'font-heading text-xl font-bold tracking-tight'}>
        GlobeTales
      </span>
    </a>
  );
}
