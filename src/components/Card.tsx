import type { ReactNode } from 'react';

/** A white museum-signage card: 2px ink border, square corners. */
export default function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`border-2 border-ink bg-card ${className}`}>{children}</div>;
}
