import type { ReactNode } from 'react';

/** Centered page container matching the mockup's 1280px max width. */
export default function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-7xl px-6 sm:px-8 ${className}`}>{children}</div>;
}
