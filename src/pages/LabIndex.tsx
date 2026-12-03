import { Link } from 'react-router-dom';
import type { Environment } from '../content/types';
import { ENVIRONMENTS } from '../content/environments';
import { catalogFor } from '../content/catalog';
import Container from '../components/Container';

/** The exhibit library for one lab. One component serves all three environments. */
export default function LabIndex({ environment }: { environment: Environment }) {
  const env = ENVIRONMENTS[environment];
  const modules = catalogFor(environment);

  return (
    <div>
      <div className={`border-b-2 border-ink ${env.band}`}>
        <Container className="py-12">
          <div className="eyebrow mb-3">
            {env.letter} · {modules.length} exhibits
          </div>
          <h1 className="headline m-0 text-5xl sm:text-7xl">{env.label}</h1>
          <p className="mt-5 max-w-[640px] text-lg leading-relaxed">{env.tagline}</p>
        </Container>
      </div>

      <Container className="py-12">
        <ul className="grid list-none gap-6 p-0 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          {modules.map((m) => {
            const meta = `${m.difficulty} · ${m.estimatedMinutes} min`.toUpperCase();
            const inner = (
              <>
                <div className="mb-3 flex items-center gap-2.5">
                  <span className={`rounded-lg px-2 py-1 font-mono text-sm font-semibold ${env.chip}`}>
                    {m.exhibitTag}
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink-soft">{meta}</span>
                </div>
                <h2 className="m-0 text-2xl font-extrabold">{m.title}</h2>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{m.summary}</p>
                <div className="mt-4 font-bold">
                  {m.status === 'available' ? (
                    <span className={env.accentText}>Open exhibit →</span>
                  ) : (
                    <span className="font-mono text-xs uppercase text-ink-soft">In development</span>
                  )}
                </div>
              </>
            );

            return (
              <li key={m.id} className="flex">
                {m.status === 'available' ? (
                  <Link
                    to={`/modules/${m.slug}`}
                    className="flex flex-1 flex-col rounded-card border border-line bg-card p-6 text-ink no-underline shadow-card transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="flex flex-1 flex-col rounded-card border border-dashed border-line bg-card/60 p-6 text-ink">
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </div>
  );
}
