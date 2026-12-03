import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/Container';

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 text-ink no-underline">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <circle cx="14" cy="14" r="11" fill="none" stroke="#14161A" strokeWidth="3" />
        <line x1="22" y1="22" x2="31" y2="31" stroke="#14161A" strokeWidth="4" strokeLinecap="round" />
        <rect x="8" y="14" width="3" height="5" fill="#F2A900" />
        <rect x="12.5" y="10" width="3" height="9" fill="#1F5BD8" />
        <rect x="17" y="7" width="3" height="12" fill="#0F7A4E" />
      </svg>
      <span className="text-2xl font-extrabold tracking-tight">DataLens</span>
    </Link>
  );
}

const NAV = [
  { to: '/detective', label: 'Data Detective' },
  { to: '/statplay', label: 'StatPlay' },
  { to: '/causation', label: 'Causation Lab' },
  { to: '/datajam', label: 'DataJam' },
  { to: '/glossary', label: 'Glossary' },
];

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-ink focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-line bg-[#fffaf4]/85 backdrop-blur-md">
        <Container className="flex flex-wrap items-center gap-x-6 gap-y-3 py-4">
          <Logo />
          <nav aria-label="Primary" className="flex flex-1 flex-wrap gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-3.5 py-2.5 text-[15px] font-semibold text-ink no-underline hover:text-statplay"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            to="/modules/average-trap"
            className="rounded-full bg-ink px-5 py-3 text-[15px] font-bold text-paper no-underline shadow-soft"
          >
            Start an investigation →
          </Link>
        </Container>
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-line bg-card/70">
        <Container className="flex flex-wrap justify-between gap-4 py-8 text-sm">
          <span className="font-bold">DataLens · An open-source DataJam project</span>
          <span className="font-mono">
            Synthetic data is always labeled · No trackers · No accounts
          </span>
          <span>
            <Link to="/glossary">Glossary</Link> · <Link to="/about">About &amp; methodology</Link>
          </span>
        </Container>
      </footer>
    </div>
  );
}
