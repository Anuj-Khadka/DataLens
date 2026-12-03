import { useId } from 'react';

interface SliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  /** Short unit shown around the number input, e.g. "$" / "k". */
  prefix?: string;
  suffix?: string;
  /** Accessible name for the number input if it should differ from `label`. */
  numberAriaLabel?: string;
}

/**
 * A range slider paired with a number input, per the accessibility rule that
 * every slider gets a keyboard-friendly numeric alternative. Both inputs are
 * clamped to [min, max] and report the same value.
 */
export default function Slider({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
  prefix,
  suffix,
  numberAriaLabel,
}: SliderProps) {
  const id = useId();

  const clamp = (n: number) => Math.max(min, Math.min(max, n));
  const handle = (raw: string) => {
    const n = Number(raw);
    if (Number.isNaN(n)) return;
    onChange(clamp(n));
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <label htmlFor={id} className="flex-[1_1_100%] text-base font-bold">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => handle(e.target.value)}
        className="h-11 flex-[1_1_320px] accent-detective-deep"
      />
      <div className="flex items-center gap-1.5">
        {prefix && <span className="font-mono text-base">{prefix}</span>}
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label={numberAriaLabel ?? label}
          onChange={(e) => handle(e.target.value)}
          className="min-h-[44px] w-24 rounded-lg border border-line bg-card px-2 font-mono text-base"
        />
        {suffix && <span className="font-mono text-base">{suffix}</span>}
      </div>
    </div>
  );
}
