import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Environment } from '../content/types';
import { ENVIRONMENTS } from '../content/environments';

/**
 * A lab (environment) card for the homepage: a colored header with decorative
 * art, then the lab name, description, and a sample of its exhibits.
 */
export default function LabCard({
  environment,
  art,
  meta,
  sample,
}: {
  environment: Environment;
  art: ReactNode;
  /** Small mono line, e.g. "D · 10 EXHIBITS". */
  meta: string;
  /** Sample exhibit names, e.g. "Misleading graphs · Average trap". */
  sample: string;
}) {
  const env = ENVIRONMENTS[environment];
  return (
    <Link
      to={env.path}
      className="flex flex-col border-2 border-ink bg-card text-ink no-underline"
    >
      <div
        className={`flex h-[180px] items-center justify-center border-b-2 border-ink p-7 ${env.cardHeader}`}
      >
        {art}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-7">
        <div className={`font-mono text-[13px] font-semibold ${env.accentText}`}>{meta}</div>
        <h3 className="m-0 text-3xl font-extrabold">{env.label}</h3>
        <p className="m-0 text-base leading-relaxed">{env.tagline}</p>
        <div className="mt-auto pt-3 text-[15px] font-bold">{sample} →</div>
      </div>
    </Link>
  );
}
