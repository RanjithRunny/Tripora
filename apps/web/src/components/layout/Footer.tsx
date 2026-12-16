import { Brand } from '@/components/layout/Brand';

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-primary text-white">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-10">
        <div className="max-w-md space-y-3">
          <div className="text-white [&_a]:text-white">
            <Brand />
          </div>
          <p className="text-sm text-white/75">Every Destination Has a Story</p>
        </div>
        <nav
          className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm sm:grid-cols-3"
          aria-label="Footer"
        >
          <a className="hover:text-accent" href="/destinations">
            Countries
          </a>
          <a className="hover:text-accent" href="/photography">
            Photography credits
          </a>
          <a className="hover:text-accent" href="/#stories">
            Stories
          </a>
          <a className="hover:text-accent" href="/budget-planner">
            Planning
          </a>
        </nav>
      </div>
    </footer>
  );
}
