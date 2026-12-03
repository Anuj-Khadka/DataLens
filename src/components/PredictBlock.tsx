import type { Question } from '../content/types';

/**
 * Step 2 — Predict. The user commits a guess before experimenting. Feedback is
 * encouraging regardless of choice (there is no "wrong" guess here); it comes
 * from the chosen option's `feedback`, falling back to the question explanation.
 */
export default function PredictBlock({
  question,
  selectedId,
  onSelect,
}: {
  question: Question;
  selectedId: string | null;
  onSelect: (optionId: string) => void;
}) {
  const selected = question.options.find((o) => o.id === selectedId);
  const feedback = selected?.feedback ?? question.explanation;

  return (
    <section className="panel p-7">
      <div className="eyebrow mb-2">02 · Predict — commit before you look</div>
      <h2 className="mb-4 text-2xl font-extrabold">{question.prompt}</h2>
      <div className="grid gap-2.5 [grid-template-columns:repeat(auto-fit,minmax(150px,1fr))]">
        {question.options.map((o) => {
          const active = o.id === selectedId;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(o.id)}
              className={`min-h-[56px] cursor-pointer rounded-xl border px-3 py-2 text-base font-bold transition-colors ${
                active
                  ? 'border-transparent bg-ink text-paper'
                  : 'border-line bg-card text-ink hover:border-ink/40'
              }`}
            >
              {o.text}
            </button>
          );
        })}
      </div>
      {selected && (
        <p className="mt-4 rounded-xl border border-detective/40 bg-detective-tint p-4 text-base">
          {feedback}
        </p>
      )}
    </section>
  );
}
