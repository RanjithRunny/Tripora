import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Brand } from '@/components/layout/Brand';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { Button } from '@/components/ui/Button';

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-primary/10 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Brand />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          <a className="text-sm font-semibold hover:text-accent" href="#countries">
            Countries
          </a>
          <a className="text-sm font-semibold hover:text-accent" href="#stories">
            Stories
          </a>
          <a className="text-sm font-semibold hover:text-accent" href="#planning">
            Planning
          </a>
        </nav>
        <Button className="hidden md:inline-flex" size="sm">
          Explore destinations
        </Button>
        <Button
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
