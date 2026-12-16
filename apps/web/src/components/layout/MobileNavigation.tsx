import { Link } from 'react-router-dom';

export function MobileNavigation({ onNavigate }: { onNavigate: () => void }) {
  const links: Array<{ label: string; href: string }> = [
    { label: 'Search and map', href: '/search' },
    { label: 'Countries', href: '/destinations' },
    { label: 'Flavours', href: '/food' },
    { label: 'Budget planner', href: '/budget-planner' },
  ];

  return (
    <nav
      className="border-t border-primary/10 bg-background px-4 py-4 md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="grid gap-1">
        {links.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            onClick={onNavigate}
            className="min-h-11 rounded-lg px-3 py-3 text-sm font-semibold hover:bg-primary/5"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
