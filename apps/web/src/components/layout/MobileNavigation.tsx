export function MobileNavigation({ onNavigate }: { onNavigate: () => void }) {
  return (
    <nav
      className="border-t border-primary/10 bg-background px-4 py-4 md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="grid gap-1">
        {[
          ['Countries', '#countries'],
          ['Stories', '#stories'],
          ['Planning', '#planning'],
        ].map(([label, href]) => (
          <a
            key={label}
            href={href}
            onClick={onNavigate}
            className="min-h-11 rounded-lg px-3 py-3 text-sm font-semibold hover:bg-primary/5"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
