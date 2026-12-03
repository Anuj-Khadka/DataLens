import { Link } from 'react-router-dom';
import Container from '../components/Container';
import { metaForId } from '../content/catalog';
import { GLOSSARY, GLOSSARY_CATEGORIES, type GlossaryTerm } from '../content/glossary';

/** Resolve the 'available' modules a term appears in, for the "appears in" links. */
function availableLinks(term: GlossaryTerm) {
  return (term.appearsIn ?? [])
    .map((id) => metaForId(id))
    .filter((m): m is NonNullable<typeof m> => !!m && m.status === 'available');
}

/** The reference glossary: plain-language definitions grouped by theme. */
export default function Glossary() {
  return (
    <div>
      <div className="bg-gradient-to-br from-[#201c38] to-[#2d2550] text-paper">
        <Container className="py-12">
          <div className="eyebrow mb-3 text-paper/70">Reference</div>
          <h1 className="headline m-0 text-5xl sm:text-7xl">Glossary</h1>
          <p className="mt-5 max-w-[640px] text-lg leading-relaxed text-paper/90">
            Plain-language definitions of the statistical terms used across the exhibits. Each term
            links back to the exhibits where you can see it in action.
          </p>
        </Container>
      </div>

      <Container className="py-12">
        <div className="flex flex-col gap-12">
          {GLOSSARY_CATEGORIES.map((category) => {
            const terms = GLOSSARY.filter((t) => t.category === category).sort((a, b) =>
              a.term.localeCompare(b.term),
            );
            if (terms.length === 0) return null;

            return (
              <section key={category} aria-labelledby={`cat-${category}`}>
                <h2
                  id={`cat-${category}`}
                  className="eyebrow mb-5 border-b border-line pb-2 text-sm"
                >
                  {category}
                </h2>
                <dl className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
                  {terms.map((t) => {
                    const links = availableLinks(t);
                    return (
                      <div key={t.term} className="panel p-5">
                        <dt className="text-xl font-extrabold">{t.term}</dt>
                        <dd className="m-0 mt-2 text-[15px] leading-relaxed text-ink-soft">{t.definition}</dd>
                        {links.length > 0 && (
                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-semibold uppercase text-ink/60">
                              Appears in
                            </span>
                            {links.map((m) => (
                              <Link
                                key={m.id}
                                to={`/modules/${m.slug}`}
                                className="rounded-full bg-gradient-to-br from-detective to-detective-deep px-2.5 py-1 font-mono text-xs font-semibold text-[#3a1c00] no-underline shadow-soft"
                              >
                                {m.exhibitTag} · {m.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </dl>
              </section>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
