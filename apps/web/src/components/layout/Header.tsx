import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Brand } from '@/components/layout/Brand';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { Button } from '@/components/ui/Button';

export function Header() {
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      className="sticky top-0 z-40 border-b border-primary/10 bg-background/95 backdrop-blur"
    >
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Brand />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          <Link className="text-sm font-semibold hover:text-accent" to="/destinations">
            Countries
          </Link>
          <Link className="text-sm font-semibold hover:text-accent" to="/food">
            Flavours
          </Link>
          <Link className="text-sm font-semibold hover:text-accent" to="/budget-planner">
            Budget planner
          </Link>
        </nav>
        <Link
          className="hidden rounded-full bg-primary px-3 py-3 text-xs font-semibold text-white md:block"
          to="/search"
        >
          Explore destinations
        </Link>
        <Button
          ref={toggle}
          variant="ghost"
          size="sm"
          className="size-11 px-0 md:hidden"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <Menu aria-hidden="true" />
        </Button>
      </div>
      {open && <MobileNavigation onNavigate={() => setOpen(false)} />}
    </header>
  );
}
