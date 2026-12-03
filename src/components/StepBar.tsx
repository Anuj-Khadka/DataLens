import { STEP_LABELS } from '../content/types';

/**
 * Six-step progress bar: Investigate -> Predict -> Experiment -> Observe ->
 * Understand -> Apply. `current` is how many steps are filled (1-6).
 */
export default function StepBar({ current }: { current: number }) {
  return (
    <ol
      className="m-0 flex list-none flex-wrap overflow-hidden rounded-card border border-line bg-card p-0 font-mono text-[13px] shadow-soft"
      aria-label="Progress through the six steps"
    >
      {STEP_LABELS.map((label, i) => {
        const filled = i < current;
        const num = String(i + 1).padStart(2, '0');
        return (
          <li
            key={label}
            aria-current={i === current - 1 ? 'step' : undefined}
            className={`flex-[1_1_120px] border-r border-line px-3.5 py-3 font-semibold ${
              filled ? 'bg-ink text-paper' : 'bg-card text-ink-soft'
            }`}
          >
            {num} {label}
          </li>
        );
      })}
    </ol>
  );
}
