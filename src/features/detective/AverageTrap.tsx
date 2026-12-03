import { useState } from 'react';
import type { InteractionProps } from '../../content/types';
import { mean, median } from '../../lib/statistics';
import Slider from '../../components/Slider';

/** Nine fixed baseline salaries (in $k); the tenth (top earner) is adjustable. */
const BASE = [42, 45, 48, 50, 52, 55, 58, 60, 65];
const TOP_DEFAULT = 525;
const TOP_MIN = 70;
const TOP_MAX = 1000;
const SCALE_MAX = 1000; // $1M, the right edge of the strip plot

/** Vertical stagger (px) so clustered dots don't overlap. */
const DOT_STAGGER = [0, 20, 40, 0, 20, 40, 0, 20, 40, 0];

const fmtK = (k: number) => '$' + Math.round(k * 1000).toLocaleString('en-US');
const pct = (k: number) => Math.max(0, Math.min(100, (k / SCALE_MAX) * 100));

/**
 * D2 · The Average Trap — the Experiment + Observe workspace.
 * A strip plot of ten salaries with mean and median markers; dragging the top
 * earner shows the mean chasing the outlier while the median barely moves.
 * Reset is handled by ModuleShell remounting this component (top returns to
 * its default), so no internal reset wiring is needed.
 */
export default function AverageTrap({ onProgress }: InteractionProps) {
  const [top, setTop] = useState(TOP_DEFAULT);

  const all = [...BASE, top].sort((a, b) => a - b);
  const meanVal = mean(all) ?? 0;
  const medianVal = median(all) ?? 0;
  const aboveMean = all.filter((v) => v > meanVal).length;

  const handleTop = (v: number) => {
    setTop(v);
    onProgress?.(4); // experimenting + observing live
  };

  const observeNote =
    top > 200
      ? 'The mean follows the top earner wherever you drag it. The median barely notices — it only cares about the middle of the line.'
      : 'With no extreme earner, the mean and median nearly agree. The average now describes the group well.';

  return (
    <section className="panel p-7">
      <div className="eyebrow mb-2">03 · Experiment</div>
      <h2 className="mb-1.5 text-2xl font-extrabold">Drag the top earner. Watch which number moves.</h2>
      <p className="mb-6 text-base">Each dot is one graduate. Nine are clustered. One is not.</p>

      {/* Strip plot */}
      <div
        className="relative mx-2 border-b-2 border-ink"
        style={{ height: 150 }}
        role="img"
        aria-label={`Strip plot of ten salaries from $0 to $1,000,000. Mean marker at ${fmtK(
          meanVal,
        )}, median marker at ${fmtK(medianVal)}. Nine salaries cluster between ${fmtK(
          BASE[0],
        )} and ${fmtK(BASE[BASE.length - 1])}; the top earner is at ${fmtK(top)}.`}
      >
        {/* Mean marker (solid amber) */}
        <div
          className="absolute bottom-0 top-0 border-l-[3px] border-detective transition-[left] duration-200 motion-reduce:transition-none"
          style={{ left: `${pct(meanVal)}%` }}
        />
        <div
          className="absolute top-[-4px] translate-x-1.5 whitespace-nowrap bg-detective px-1.5 py-0.5 font-mono text-[13px] font-semibold transition-[left] duration-200 motion-reduce:transition-none"
          style={{ left: `${pct(meanVal)}%` }}
        >
          MEAN {fmtK(meanVal)}
        </div>

        {/* Median marker (dashed ink) */}
        <div
          className="absolute bottom-0 top-0 border-l-[3px] border-dashed border-ink"
          style={{ left: `${pct(medianVal)}%` }}
        />
        <div
          className="absolute top-[26px] translate-x-1.5 whitespace-nowrap bg-ink px-1.5 py-0.5 font-mono text-[13px] font-semibold text-paper"
          style={{ left: `${pct(medianVal)}%` }}
        >
          MEDIAN {fmtK(medianVal)}
        </div>

        {/* Dots */}
        {all.map((v, i) => {
          const isTop = v === top;
          return (
            <div
              key={`${v}-${i}`}
              title={fmtK(v)}
              className={`absolute -ml-2 box-border h-4 w-4 rounded-full border-2 border-ink transition-[left] duration-200 motion-reduce:transition-none ${
                isTop ? 'bg-detective' : 'bg-card'
              }`}
              style={{ left: `${pct(v)}%`, bottom: `${8 + DOT_STAGGER[i]}px` }}
            />
          );
        })}
      </div>
      <div className="mx-2 mb-6 mt-1.5 flex justify-between font-mono text-xs">
        <span>$0</span>
        <span>$250k</span>
        <span>$500k</span>
        <span>$750k</span>
        <span>$1M</span>
      </div>

      {/* Control */}
      <Slider
        label="Top graduate's salary"
        min={TOP_MIN}
        max={TOP_MAX}
        step={5}
        value={top}
        onChange={handleTop}
        prefix="$"
        suffix="k"
        numberAriaLabel="Top salary in thousands of dollars"
      />

      {/* 04 Observe */}
      <div
        className="mt-6 grid overflow-hidden rounded-xl border border-line [grid-template-columns:repeat(auto-fit,minmax(170px,1fr))]"
        aria-live="polite"
      >
        <div className="border-r border-line bg-detective-tint p-[18px]">
          <div className="eyebrow">04 · Observe — Mean</div>
          <div className="headline text-4xl">{fmtK(meanVal)}</div>
        </div>
        <div className="border-r border-line p-[18px]">
          <div className="eyebrow">Median</div>
          <div className="headline text-4xl">{fmtK(medianVal)}</div>
        </div>
        <div className="p-[18px]">
          <div className="eyebrow">Earn more than the mean</div>
          <div className="headline text-4xl">{aboveMean} of 10</div>
        </div>
      </div>
      <p className="mt-4 text-base leading-relaxed">{observeNote}</p>
    </section>
  );
}
