import type { ReactNode } from 'react';

/** A white card: rounded corners, soft hairline border and shadow. */
export default function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`panel ${className}`}>{children}</div>;
}
