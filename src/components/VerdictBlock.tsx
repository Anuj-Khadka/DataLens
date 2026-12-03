import type { Question } from '../content/types';

/**
 * Step 5 — Understand / Verdict. Each option gives explanatory feedback; a wrong
 * answer gets a constructive hint, never just "wrong". Correct/incorrect is
 * carried by a label and background tint, never color alone.
 */
export default function VerdictBlock({
  question,
  selectedId,
  onSelect,
}: {
  question: Question;
  selectedId: string | null;
  onSelect: (optionId: string) => void;
}) {
  const selected = question.options.find((o) => o.id === selectedId);
  const isCorrect = selected ? question.correctOptionIds.includes(selected.id) : false;
  const feedback = selected?.feedback ?? question.explanation;

  return (
    <section className="panel p-6">
      <div className="eyebrow mb-2">05 · Understand — your verdict</div>
      <h2 className="mb-4 text-xl font-extrabold leading-tight">{question.prompt}</h2>
      <div className="flex flex-col gap-2.5">
        {question.options.map((o, i) => {
          const active = o.id === selectedId;
          const correct = question.correctOptionIds.includes(o.id);
          const key = String.fromCharCode(65 + i); // A, B, C, ...
          let bg = 'border-line bg-card hover:border-ink/40';
          if (active) bg = correct ? 'border-transparent bg-correct' : 'border-transparent bg-wrong';
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(o.id)}
              className={`min-h-[52px] cursor-pointer rounded-xl border px-3.5 py-3 text-left text-[15px] leading-snug text-ink transition-colors ${bg}`}
            >
              <span className="font-mono font-semibold">{key}</span>&nbsp;&nbsp;{o.text}
            </button>
          );
        })}
      </div>
      {selected && (
        <div
          className={`mt-4 rounded-xl border border-line p-4 ${isCorrect ? 'bg-correct' : 'bg-detective-tint'}`}
          role="status"
        >
          <div className="mb-1.5 text-base font-extrabold">
            {isCorrect ? 'Correct.' : 'Not quite — here is the hint.'}
          </div>
          <p className="m-0 text-[15px] leading-relaxed">{feedback}</p>
        </div>
      )}
    </section>
  );
}
