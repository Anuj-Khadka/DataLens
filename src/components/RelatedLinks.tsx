import { Link } from 'react-router-dom';
import { metaForId } from '../content/catalog';
import { ENVIRONMENTS } from '../content/environments';

/**
 * Step 6 — Apply. Links to related exhibits (and optionally DataJam stages),
 * plus a short model/data note so the origin of the data is always visible.
 */
export default function RelatedLinks({
  relatedModuleIds,
  applyPrompt,
  modelNote,
}: {
  relatedModuleIds: string[];
  applyPrompt?: string;
  modelNote?: string;
}) {
  const related = relatedModuleIds.map((id) => metaForId(id)).filter((m) => m !== undefined);

  return (
    <section className="border-2 border-ink bg-card p-6">
      <div className="eyebrow mb-2.5">06 · Apply — related exhibits</div>
      {applyPrompt && <p className="mb-3 text-[15px] leading-relaxed">{applyPrompt}</p>}
      <ul className="m-0 list-none p-0">
        {related.map((m, i) => (
          <li key={m.id}>
            <Link
              to={`/modules/${m.slug}`}
              className={`flex justify-between py-3 font-bold text-ink no-underline hover:underline ${
                i < related.length - 1 ? 'border-b border-ink' : ''
              }`}
            >
              <span>
                <span className={`font-mono ${ENVIRONMENTS[m.environment].accentText}`}>
                  {m.exhibitTag}
                </span>
                &nbsp;&nbsp;{m.title}
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
      {modelNote && (
        <p className="mt-4 font-mono text-xs leading-relaxed text-ink/70">Model note: {modelNote}</p>
      )}
    </section>
  );
}
