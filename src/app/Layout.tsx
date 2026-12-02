import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-ink focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="border-b-2 border-ink bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link to="/" className="headline text-2xl text-ink no-underline">
            DataLens
          </Link>
          <nav aria-label="Primary" className="eyebrow flex gap-5">
            <Link to="/detective" className="text-ink no-underline hover:underline">
              Detective
            </Link>
            <Link to="/statplay" className="text-ink no-underline hover:underline">
              StatPlay
            </Link>
            <Link to="/causation" className="text-ink no-underline hover:underline">
              Causation
            </Link>
            <Link to="/datajam" className="text-ink no-underline hover:underline">
              DataJam
            </Link>
          </nav>
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
        {children}
      </main>

      <footer className="border-t-2 border-ink bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-6">
          <p className="eyebrow text-paper">See beyond the numbers</p>
          <p className="mt-2 max-w-prose text-sm text-paper/80">
            A free, client-side data-literacy lab. No accounts, no trackers. All data is
            labeled by origin.
          </p>
        </div>
      </footer>
    </div>
  );
}
