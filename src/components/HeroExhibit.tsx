import { useState } from 'react';

/**
 * The homepage's "try it now" exhibit: a bar chart whose y-axis the viewer can
 * switch between "As published" (truncated 71.5–74.5%) and "Through the lens"
 * (full 0–100%). Ported from Main.dc.html's script block.
 */
export default function HeroExhibit() {
  const [full, setFull] = useState(false);

  const H = 230;
  const lo = full ? 0 : 71.5;
  const hi = full ? 100 : 74.5;
  const h = (v: number) => Math.round(((v - lo) / (hi - lo)) * H);

  const bars = [
    { label: 'Before', value: 72, fill: '#C9CCD2' },
    { label: 'After', value: 74, fill: '#1F5BD8' },
  ];

  const caption = full
    ? 'With the axis starting at zero, the jump is 2 percentage points. Real, maybe, but hardly soaring — and the chart can’t tell us the method caused it.'
    : 'The “after” bar looks far taller. Before you believe it, check where the y-axis starts.';

  return (
    <div className="flex-[1_1_480px] overflow-hidden rounded-card border border-line bg-card shadow-card">
      <div className="flex items-center justify-between border-b border-line bg-gradient-to-br from-detective to-detective-deep px-4 py-3">
        <span className="font-mono text-[13px] font-semibold">EXHIBIT A · Try it now</span>
        <span className="font-mono text-xs">Fictional data</span>
      </div>
      <div className="px-7 py-6">
        <p className="mb-1 font-mono text-[13px]">Lincoln High press release</p>
        <h2 className="mb-5 text-2xl font-extrabold leading-tight">
          &ldquo;New teaching method sends test scores soaring.&rdquo;
        </h2>

        <div
          className="relative flex items-end gap-3 border-b-2 border-l-2 border-ink px-10"
          style={{ height: 240 }}
          role="img"
          aria-label={`Bar chart. Before: 72 percent. After: 74 percent. Y-axis range ${
            full ? '0 to 100 percent' : '71.5 to 74.5 percent'
          }.`}
        >
          <span className="absolute -left-11 top-[-6px] font-mono text-xs">
            {full ? '100%' : '74.5%'}
          </span>
          <span className="absolute -left-11 bottom-[-6px] font-mono text-xs">
            {full ? '0%' : '71.5%'}
          </span>
          {bars.map((b) => (
            <div key={b.label} className="flex flex-1 flex-col items-center gap-1.5">
              <span className="font-mono text-sm font-semibold">{b.value}%</span>
              <div
                className="w-full transition-[height] duration-500 motion-reduce:transition-none"
                style={{ height: `${h(b.value)}px`, background: b.fill }}
              />
            </div>
          ))}
        </div>
        <div className="flex gap-3 px-10 pt-2 text-sm font-semibold">
          {bars.map((b) => (
            <span key={b.label} className="flex-1 text-center">
              {b.label}
            </span>
          ))}
        </div>

        <div className="mt-6 flex overflow-hidden rounded-full border border-line">
          <button
            type="button"
            aria-pressed={!full}
            onClick={() => setFull(false)}
            className={`min-h-[48px] flex-1 cursor-pointer text-[15px] font-bold ${
              full ? 'bg-card text-ink' : 'bg-ink text-paper'
            }`}
          >
            As published
          </button>
          <button
            type="button"
            aria-pressed={full}
            onClick={() => setFull(true)}
            className={`min-h-[48px] flex-1 cursor-pointer border-l border-line text-[15px] font-bold ${
              full ? 'bg-ink text-paper' : 'bg-card text-ink'
            }`}
          >
            Through the lens
          </button>
        </div>
        <p className="mt-4 min-h-[46px] text-base leading-snug">{caption}</p>
      </div>
    </div>
  );
}
