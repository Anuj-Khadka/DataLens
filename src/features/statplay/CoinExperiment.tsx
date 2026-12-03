import { useState } from 'react';
import type { InteractionProps } from '../../content/types';
import { mulberry32 } from '../../lib/random';
import { binomialProbAtLeast } from '../../lib/statistics';

interface Run {
  n: number;
  heads: number;
  p: number; // true probability used for this run
}

const INITIAL_SEED = 7;
const THEORY_8PLUS = binomialProbAtLeast(8, 10, 0.5) ?? 0; // ~0.0547

/**
 * S1 · The Coin Experiment — Experiment + Observe.
 * Flip a coin at a chosen true probability and watch the observed frequency
 * bounce around for small samples and settle for large ones; then run 500
 * fair-coin experiments of 10 flips to see how often 8+ heads shows up.
 * Seeded (mulberry32) so Reset (shell remount) replays the same sequence.
 */
export default function CoinExperiment({ onProgress }: InteractionProps) {
  const [pPct, setPPct] = useState(50);
  const [seed, setSeed] = useState(INITIAL_SEED);
  const [last, setLast] = useState<number[]>([]);
  const [runs, setRuns] = useState<Run[]>([]);
  const [hist, setHist] = useState<number[] | null>(null);

  const flip = (n: number) => {
    const rng = mulberry32(seed);
    const p = pPct / 100;
    const out: number[] = [];
    for (let i = 0; i < n; i++) out.push(rng() < p ? 1 : 0);
    const heads = out.reduce((a, b) => a + b, 0);
    setLast(out);
    setRuns((prev) => [{ n, heads, p }, ...prev].slice(0, 6));
    setSeed((s) => s + 1);
    onProgress?.(3);
  };

  const runMany = () => {
    const rng = mulberry32(seed + 999);
    const counts = new Array(11).fill(0) as number[];
    for (let i = 0; i < 500; i++) {
      let c = 0;
      for (let j = 0; j < 10; j++) if (rng() < 0.5) c++;
      counts[c] += 1;
    }
    setHist(counts);
    setSeed((s) => s + 1);
    onProgress?.(4);
  };

  const grid = last.slice(0, 100);
  const histMax = hist ? Math.max(1, ...hist) : 1;
  const eightPlus = hist ? hist[8] + hist[9] + hist[10] : 0;

  return (
    <>
      <section className="panel p-7">
        <div className="eyebrow mb-2">03 · Experiment</div>
        <h2 className="mb-5 text-2xl font-extrabold">Flip it yourself.</h2>

        <div className="mb-5 flex flex-wrap items-end gap-6">
          <div className="flex-[1_1_260px]">
            <label htmlFor="coin-p" className="text-base font-bold">
              True chance of heads: <span className="font-mono">{pPct}%</span>
            </label>
            <input
              id="coin-p"
              type="range"
              min={10}
              max={90}
              step={5}
              value={pPct}
              onChange={(e) => setPPct(Number(e.target.value))}
              className="h-11 w-full accent-statplay"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => flip(10)}
              className="min-h-[52px] cursor-pointer rounded-full border border-line bg-card px-5 text-base font-extrabold shadow-soft"
            >
              Flip 10
            </button>
            <button
              type="button"
              onClick={() => flip(100)}
              className="min-h-[52px] cursor-pointer rounded-full border border-line bg-card px-5 text-base font-extrabold shadow-soft"
            >
              Flip 100
            </button>
            <button
              type="button"
              onClick={() => flip(1000)}
              className="min-h-[52px] cursor-pointer rounded-full bg-gradient-to-br from-statplay to-statplay-deep px-5 text-base font-extrabold text-paper shadow-soft"
            >
              Flip 1,000
            </button>
          </div>
        </div>

        {/* Flip grid (up to 100 of the latest run) */}
        <div
          className="grid gap-[3px] rounded-xl border border-line bg-paper p-3.5"
          style={{ gridTemplateColumns: 'repeat(25, minmax(0, 1fr))', minHeight: 60 }}
          role="img"
          aria-label={
            grid.length
              ? `Latest run: ${grid.filter((v) => v === 1).length} heads shown of ${grid.length} cells (blue = heads).`
              : 'No flips yet.'
          }
        >
          {grid.map((v, i) => (
            <div
              key={i}
              className={`aspect-square rounded-[3px] border border-line ${v ? 'bg-statplay' : 'bg-card'}`}
            />
          ))}
        </div>
        <p className="mt-2 font-mono text-xs">
          {last.length
            ? `Blue = heads, white = tails. Showing ${Math.min(100, last.length)} of ${last.length} flips from the latest run.`
            : 'Your flips will appear here.'}
        </p>

        {/* Runs table */}
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-sm">
            <thead>
              <tr className="bg-ink text-paper">
                <th className="p-2.5 text-left">Run</th>
                <th className="p-2.5 text-right">Flips</th>
                <th className="p-2.5 text-right">Heads</th>
                <th className="p-2.5 text-right">Observed</th>
                <th className="p-2.5 text-right">Off by</th>
              </tr>
            </thead>
            <tbody>
              {runs.map((r, i) => {
                const observed = (r.heads / r.n) * 100;
                const offBy = Math.abs(r.heads / r.n - r.p) * 100;
                return (
                  <tr key={runs.length - i} className="border-b border-line">
                    <td className="p-2.5">#{runs.length - i}</td>
                    <td className="p-2.5 text-right">{r.n.toLocaleString('en-US')}</td>
                    <td className="p-2.5 text-right">{r.heads.toLocaleString('en-US')}</td>
                    <td className="p-2.5 text-right">{observed.toFixed(1)}%</td>
                    <td className="p-2.5 text-right font-semibold">{offBy.toFixed(1)} pts</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {runs.length === 0 && (
            <p className="mt-3 text-[15px]">
              No runs yet. Try ten flips a few times, then a thousand — watch the “Off by” column
              shrink as the sample grows.
            </p>
          )}
        </div>
      </section>

      <section className="panel p-7">
        <div className="eyebrow mb-2">04 · Observe — the big test</div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 className="flex-[1_1_360px] text-2xl font-extrabold">
            Run 500 friends, each flipping a fair coin 10 times.
          </h2>
          <button
            type="button"
            onClick={runMany}
            className="min-h-[52px] cursor-pointer rounded-full bg-ink px-5 text-base font-extrabold text-paper shadow-soft"
          >
            Run 500 experiments
          </button>
        </div>

        {/* Histogram of heads-per-10-flips */}
        <div
          className="flex h-[200px] items-end gap-1.5 border-b-2 border-ink"
          role="img"
          aria-label={
            hist
              ? `Histogram of heads in 10 flips across 500 fair-coin experiments. ${eightPlus} experiments gave 8 or more heads.`
              : 'Histogram not run yet.'
          }
        >
          {Array.from({ length: 11 }, (_, k) => {
            const c = hist ? hist[k] : 0;
            const heightPct = hist ? Math.round((c / histMax) * 88) : 4;
            return (
              <div
                key={k}
                className="flex h-full flex-1 flex-col items-center justify-end gap-1"
              >
                <span className="font-mono text-[11px]">{hist ? c : ''}</span>
                <div
                  className={`box-border w-full rounded-t-md transition-[height] duration-300 motion-reduce:transition-none ${
                    k >= 8 ? 'bg-detective' : 'bg-statplay'
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1.5 flex gap-1.5 font-mono text-xs">
          {Array.from({ length: 11 }, (_, k) => (
            <span key={k} className="flex-1 text-center">
              {k}
            </span>
          ))}
        </div>
        <p className="mt-1 text-center font-mono text-xs">heads out of 10</p>

        <p className="mt-4 rounded-xl border border-statplay/30 bg-statplay-tint p-4 text-[17px] leading-relaxed">
          {hist
            ? `${eightPlus} of 500 fair-coin experiments (${((eightPlus / 500) * 100).toFixed(
                1,
              )}%) produced 8 or more heads — close to the theoretical ${(THEORY_8PLUS * 100).toFixed(
                1,
              )}%. Your friend’s result is unusual, but nowhere near impossible.`
            : 'The amber bars (8, 9, 10 heads) will show how often a fair coin looks “rigged.” Run it to find out.'}
        </p>
      </section>
    </>
  );
}
