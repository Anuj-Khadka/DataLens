import { useState } from 'react';
import type { InteractionProps } from '../../content/types';
import { pearson } from '../../lib/statistics';

// Illustrative monthly model: temperature drives both ice cream and drownings.
const TEMP = [30, 34, 45, 56, 66, 76, 84, 82, 72, 60, 47, 36];
const NOISE_ICE = [3, -4, 2, -2, 5, -3, 4, -5, 1, 3, -2, 0];
const NOISE_DROWN = [0, 1, -1, 1, -1, 2, -1, 1, 0, -1, 1, 0];
const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

const ICE = TEMP.map((t, i) => 20 + 1.6 * (t - 30) + NOISE_ICE[i]);
const DROWN = TEMP.map((t, i) => Math.max(0, Math.round(2 + 0.22 * (t - 30) + NOISE_DROWN[i])));
const R = (pearson(ICE, DROWN) ?? 0).toFixed(2);
const BASE_TOTAL = DROWN.reduce((a, b) => a + b, 0);
const MAX_D = Math.max(...DROWN);
const ICE_TOTAL = Math.round(ICE.reduce((a, b) => a + b, 0));

/**
 * C1 · The Hidden Variable — Experiment + Observe.
 * Reveal that hot weather (not ice cream) drives drownings, then intervene:
 * banning ice cream changes nothing, while adding summer lifeguards — acting on
 * the real causal path — cuts drownings. Reset is the shell remount.
 */
export default function HiddenVariable({ onProgress }: InteractionProps) {
  const [revealed, setRevealed] = useState(false);
  const [ban, setBan] = useState(false);
  const [guard, setGuard] = useState(false);

  const actual = DROWN.map((d, i) => (guard && TEMP[i] > 65 ? Math.round(d * 0.5) : d));
  const total = actual.reduce((a, b) => a + b, 0);
  const change = total === BASE_TOTAL ? '0' : `−${Math.round((1 - total / BASE_TOTAL) * 100)}%`;
  const iceLabel = ban ? '0' : `${ICE_TOTAL}k`;

  const toggleReveal = () => {
    setRevealed((v) => !v);
    onProgress?.(3);
  };
  const toggleBan = () => {
    setBan((v) => !v);
    onProgress?.(4);
  };
  const toggleGuard = () => {
    setGuard((v) => !v);
    onProgress?.(4);
  };

  const interveneNote =
    ban && !guard
      ? 'Ice cream sales fell to zero. Drownings did not change at all, because in this model ice cream was never the cause.'
      : guard
        ? 'Lifeguards act on the real path (hot weather → swimming → drowning), so summer drownings fall.'
        : 'Pick an intervention. Changing the true cause changes the outcome; changing a bystander does not.';

  const toggleClasses = (on: boolean) =>
    `min-h-[52px] cursor-pointer rounded-full px-5 text-[15px] font-extrabold shadow-soft ${
      on ? 'border border-transparent bg-ink text-paper' : 'border border-line bg-card text-ink'
    }`;

  return (
    <section className="panel p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="eyebrow mb-2">03 · Experiment — draw the story</div>
          <h2 className="text-2xl font-extrabold">What is really connected to what?</h2>
        </div>
        <button
          type="button"
          onClick={toggleReveal}
          className={`min-h-[52px] cursor-pointer rounded-full px-5 text-base font-extrabold shadow-soft ${
            revealed
              ? 'border border-line bg-card text-ink'
              : 'bg-gradient-to-br from-detective to-detective-deep text-[#3a1c00]'
          }`}
        >
          {revealed ? 'Hide hidden variable' : 'Reveal the hidden variable'}
        </button>
      </div>

      {/* Scatterplot */}
      <div className="mb-6 grid items-center gap-5 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="m-0 text-base leading-relaxed">
            Months with more ice cream sales really do see more drownings.
          </p>
          <div className="mt-3 inline-block rounded-lg border border-line px-3 py-2 font-mono text-[15px] font-semibold shadow-soft">
            Correlation r = {R}
          </div>
        </div>
        <div>
          <svg
            viewBox="0 0 420 260"
            className="block h-auto w-full"
            role="img"
            aria-label="Scatterplot: ice cream sales and drownings rise together across twelve months."
          >
            <line x1="40" y1="220" x2="400" y2="220" stroke="#14161A" strokeWidth="2" />
            <line x1="40" y1="20" x2="40" y2="220" stroke="#14161A" strokeWidth="2" />
            <text x="220" y="250" textAnchor="middle" fontFamily="monospace" fontSize="12">
              ice cream sales →
            </text>
            <text
              x="14"
              y="120"
              textAnchor="middle"
              fontFamily="monospace"
              fontSize="12"
              transform="rotate(-90 14 120)"
            >
              drownings →
            </text>
            {ICE.map((v, i) => {
              const cx = Math.round(60 + ((v - 10) / 100) * 320);
              const cy = Math.round(205 - (DROWN[i] / 14) * 180);
              const fill = revealed ? (TEMP[i] > 60 ? '#F2A900' : '#BFD8F2') : '#FFFFFF';
              return <circle key={i} cx={cx} cy={cy} r="9" fill={fill} stroke="#14161A" strokeWidth="2" />;
            })}
          </svg>
          {revealed && (
            <div className="mt-1.5 flex items-center gap-2 font-mono text-xs">
              <span>Colored by temperature:</span>
              <span className="inline-block h-3.5 w-3.5 border-2 border-ink" style={{ background: '#BFD8F2' }} />
              cold
              <span className="inline-block h-3.5 w-3.5 border-2 border-ink bg-detective" />
              hot
            </div>
          )}
        </div>
      </div>

      {/* Causal diagram */}
      <div className="relative overflow-hidden rounded-xl border border-line bg-paper" style={{ height: 280 }}>
        <svg
          viewBox="0 0 800 280"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <line
            x1="200"
            y1="220"
            x2="600"
            y2="220"
            stroke="#14161A"
            strokeWidth="3"
            strokeDasharray={revealed ? '10 10' : '0'}
            opacity={revealed ? 0.35 : 1}
          />
          <line x1="400" y1="70" x2="200" y2="200" stroke="#0F7A4E" strokeWidth="4" opacity={revealed ? 1 : 0} />
          <line x1="400" y1="70" x2="520" y2="150" stroke="#0F7A4E" strokeWidth="4" opacity={revealed ? 1 : 0} />
          <line x1="540" y1="160" x2="600" y2="200" stroke="#0F7A4E" strokeWidth="4" opacity={revealed ? 1 : 0} />
        </svg>
        <div className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-line bg-card px-4 py-3 font-extrabold shadow-soft" style={{ left: '25%', top: 220 }}>
          Ice cream sales
        </div>
        <div className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-line bg-card px-4 py-3 font-extrabold shadow-soft" style={{ left: '75%', top: 220 }}>
          Drownings
        </div>
        <div className="absolute -translate-x-1/2 bg-paper px-1.5 font-mono text-[13px] font-semibold" style={{ left: '50%', top: 236 }}>
          {revealed ? 'no direct effect' : 'moves together?'}
        </div>
        {revealed && (
          <>
            <div className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-gradient-to-br from-detective to-detective-deep px-5 py-3.5 text-lg font-black text-[#3a1c00] shadow-soft" style={{ left: '50%', top: 56 }}>
              HOT WEATHER
            </div>
            <div className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-causation/50 bg-card px-3 py-2 text-sm font-bold shadow-soft" style={{ left: '66%', top: 150 }}>
              More swimming
            </div>
          </>
        )}
      </div>

      {/* Intervene */}
      <div className="mt-6">
        <div className="eyebrow mb-2.5">04 · Observe — intervene on the model</div>
        <div className="mb-4 flex flex-wrap gap-2.5">
          <button type="button" aria-pressed={ban} onClick={toggleBan} className={toggleClasses(ban)}>
            {ban ? '✓ Ice cream banned' : 'Ban ice cream'}
          </button>
          <button type="button" aria-pressed={guard} onClick={toggleGuard} className={toggleClasses(guard)}>
            {guard ? '✓ Summer lifeguards added' : 'Add summer lifeguards'}
          </button>
        </div>

        {/* Monthly drownings bars */}
        <div
          className="flex h-[170px] items-end gap-1.5 border-b-2 border-ink"
          role="img"
          aria-label={`Monthly drownings. Total this year: ${total}.`}
        >
          {actual.map((d, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="font-mono text-[11px]">{d}</span>
              <div
                className="box-border w-full rounded-t-md bg-causation transition-[height] duration-300 motion-reduce:transition-none"
                style={{ height: `${Math.max(3, Math.round((d / MAX_D) * 85))}%` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex gap-1.5 font-mono text-[11px]">
          {MONTHS.map((n, i) => (
            <span key={i} className="flex-1 text-center">
              {n}
            </span>
          ))}
        </div>

        <div className="mt-4 grid overflow-hidden rounded-xl border border-line [grid-template-columns:repeat(auto-fit,minmax(170px,1fr))]" aria-live="polite">
          <div className="border-r border-line p-4">
            <div className="eyebrow">Drownings / year</div>
            <div className="headline text-4xl">{total}</div>
          </div>
          <div className="border-r border-line p-4">
            <div className="eyebrow">Change vs. no action</div>
            <div className="headline text-4xl">{change}</div>
          </div>
          <div className="p-4">
            <div className="eyebrow">Ice cream sold</div>
            <div className="headline text-4xl">{iceLabel}</div>
          </div>
        </div>
        <p className="mt-3.5 rounded-xl border border-causation/30 bg-causation-tint p-4 text-base leading-relaxed">
          {interveneNote}
        </p>
      </div>
    </section>
  );
}
