import { useState } from 'react';
import type { InteractionProps } from '../../content/types';

/**
 * D1 · Misleading Graphs — the Experiment + Observe workspace.
 * Three constructed cases, each drawn from the SAME numbers two ways: a
 * misleading "As shown" view and an honest "Through the lens" view. The viewer
 * picks a case, then flips the toggle to see the same data told fairly. Reset is
 * handled by ModuleShell remounting this component, so no internal reset wiring
 * is needed.
 */

type CaseId = 'truncated' | 'stretched' | 'dual';

const CASES: { id: CaseId; tab: string; trick: string }[] = [
  {
    id: 'truncated',
    tab: 'Truncated axis',
    trick: 'The y-axis starts at 60% instead of 0%, so a 3-point gap fills the whole chart.',
  },
  {
    id: 'stretched',
    tab: 'Stretched scale',
    trick: 'A tall, narrow frame and a zoomed y-axis turn a gentle drift into a steep climb.',
  },
  {
    id: 'dual',
    tab: 'Dual axis',
    trick: 'Two y-axes, each scaled to its own series, can make almost any two lines march together.',
  },
];

/* ---- Case data (fictional, chosen to illustrate each trick) ---------------- */

// Case 1: two coffee brands' satisfaction scores.
const C1 = { them: 61, us: 64 };

// Case 2: six months of revenue (index, 100 = start).
const C2 = [100, 102, 101, 104, 106, 109];
const C2_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

// Case 3: ice-cream sales (k) vs. shark sightings, same six months.
const C3_ICE = [20, 35, 60, 85, 95, 70];
const C3_SHARK = [2, 3, 5, 7, 8, 6];

/** Build an SVG polyline points string for a series within a plot box. */
function line(
  values: number[],
  yLo: number,
  yHi: number,
  box: { x: number; y: number; w: number; h: number },
): string {
  const n = values.length;
  return values
    .map((v, i) => {
      const x = box.x + (n === 1 ? 0 : (i / (n - 1)) * box.w);
      const y = box.y + (1 - (v - yLo) / (yHi - yLo)) * box.h;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function MisleadingGraphs({ onProgress }: InteractionProps) {
  const [caseId, setCaseId] = useState<CaseId>('truncated');
  const [honest, setHonest] = useState(false);

  const activeCase = CASES.find((c) => c.id === caseId)!;

  const switchCase = (id: CaseId) => {
    setCaseId(id);
    setHonest(false);
    onProgress?.(3); // experimenting with a new case
  };

  const setView = (toHonest: boolean) => {
    setHonest(toHonest);
    onProgress?.(toHonest ? 4 : 3); // seeing it fairly = observing
  };

  return (
    <section className="panel p-7">
      <div className="eyebrow mb-2">03 · Experiment</div>
      <h2 className="mb-1.5 text-2xl font-extrabold">Pick a trick. Then look through the lens.</h2>
      <p className="mb-6 text-base">
        Each case uses one honest dataset, drawn two ways. Flip the toggle to see the same numbers
        told fairly.
      </p>

      {/* Case switcher */}
      <div
        className="mb-6 flex flex-wrap overflow-hidden rounded-xl border border-line"
        role="tablist"
        aria-label="Chart trick"
      >
        {CASES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === caseId}
            onClick={() => switchCase(c.id)}
            className={`min-h-[48px] flex-1 cursor-pointer px-3 text-[15px] font-bold ${
              i > 0 ? 'border-l border-line' : ''
            } ${c.id === caseId ? 'bg-ink text-paper' : 'bg-card text-ink'}`}
          >
            {c.tab}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="rounded-xl border border-line p-5">
        {caseId === 'truncated' && <TruncatedChart honest={honest} />}
        {caseId === 'stretched' && <StretchedChart honest={honest} />}
        {caseId === 'dual' && <DualChart honest={honest} />}
      </div>

      {/* As shown / Through the lens toggle */}
      <div className="mt-6 flex overflow-hidden rounded-full border border-line">
        <button
          type="button"
          aria-pressed={!honest}
          onClick={() => setView(false)}
          className={`min-h-[48px] flex-1 cursor-pointer text-[15px] font-bold ${
            honest ? 'bg-card text-ink' : 'bg-ink text-paper'
          }`}
        >
          As shown
        </button>
        <button
          type="button"
          aria-pressed={honest}
          onClick={() => setView(true)}
          className={`min-h-[48px] flex-1 cursor-pointer border-l border-line text-[15px] font-bold ${
            honest ? 'bg-ink text-paper' : 'bg-card text-ink'
          }`}
        >
          Through the lens
        </button>
      </div>

      {/* 04 Observe */}
      <div className="mt-6 overflow-hidden rounded-xl border border-line" aria-live="polite">
        <div className="bg-detective-tint p-[18px]">
          <div className="eyebrow">04 · Observe</div>
          <p className="mt-1 text-base leading-relaxed">{caption(caseId, honest)}</p>
        </div>
        <div className="border-t border-line p-[18px]">
          <div className="eyebrow">The trick</div>
          <p className="mt-1 text-base leading-relaxed">{activeCase.trick}</p>
        </div>
      </div>
    </section>
  );
}

/* ---- Captions ------------------------------------------------------------- */

function caption(id: CaseId, honest: boolean): string {
  if (id === 'truncated') {
    return honest
      ? 'From a zero baseline, the two brands are nearly tied — a 3-point lead, not a landslide.'
      : 'Our brand’s bar towers over the rival’s. Before you believe it, check where the axis starts.';
  }
  if (id === 'stretched') {
    return honest
      ? 'Same numbers, natural proportions, zero baseline: a slow 9% drift across six months.'
      : 'Revenue looks like it’s exploding — a steep, dramatic climb off the top of the chart.';
  }
  return honest
    ? 'On one shared scale, shark sightings barely move. The tight “link” was two axes scaled to taste.'
    : 'Shark sightings seem to track ice-cream sales almost perfectly — surely one drives the other?';
}

/* ---- Case 1: truncated-axis bars ----------------------------------------- */

function TruncatedChart({ honest }: { honest: boolean }) {
  const H = 230;
  const lo = honest ? 0 : 60;
  const hi = honest ? 100 : 66;
  const h = (v: number) => Math.max(2, Math.round(((v - lo) / (hi - lo)) * H));

  const bars = [
    { label: 'RivalRoast', value: C1.them, fill: '#C9CCD2' },
    { label: 'Our beans', value: C1.us, fill: '#F2A900' },
  ];

  return (
    <div>
      <p className="mb-4 font-mono text-[13px]">Customer satisfaction, % who would recommend</p>
      <div
        className="relative flex items-end gap-6 border-b-2 border-l-2 border-ink pl-12 pr-4"
        style={{ height: H + 10 }}
        role="img"
        aria-label={`Bar chart of customer satisfaction. RivalRoast ${C1.them} percent, Our beans ${
          C1.us
        } percent. Y-axis range ${honest ? '0 to 100 percent' : '60 to 66 percent'}.`}
      >
        <span className="absolute left-1 top-[-6px] font-mono text-xs">{honest ? '100%' : '66%'}</span>
        <span className="absolute left-1 bottom-[-6px] font-mono text-xs">{honest ? '0%' : '60%'}</span>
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
      <div className="flex gap-6 pl-12 pr-4 pt-2 text-sm font-semibold">
        {bars.map((b) => (
          <span key={b.label} className="flex-1 text-center">
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---- Case 2: stretched aspect ratio -------------------------------------- */

function StretchedChart({ honest }: { honest: boolean }) {
  const label = `Line chart of monthly revenue from ${C2_LABELS[0]} to ${
    C2_LABELS[C2_LABELS.length - 1]
  }, rising from index ${C2[0]} to ${C2[C2.length - 1]}. ${
    honest ? 'Zero baseline, natural proportions.' : 'Zoomed y-axis, tall narrow frame.'
  }`;

  if (!honest) {
    // Misleading: tall, narrow, y zoomed to 98–112.
    const box = { x: 46, y: 16, w: 150, h: 300 };
    const yLo = 98;
    const yHi = 112;
    return (
      <div className="flex flex-col items-center">
        <p className="mb-4 self-start font-mono text-[13px]">Monthly revenue (index, Jan = 100)</p>
        <svg viewBox="0 0 230 360" className="h-[320px] w-auto" role="img" aria-label={label}>
          <line x1="46" y1="16" x2="46" y2="316" stroke="#14161A" strokeWidth="2" />
          <line x1="46" y1="316" x2="212" y2="316" stroke="#14161A" strokeWidth="2" />
          <text x="40" y="20" textAnchor="end" fontSize="11" fontFamily="monospace">
            112
          </text>
          <text x="40" y="316" textAnchor="end" fontSize="11" fontFamily="monospace">
            98
          </text>
          <polyline
            points={line(C2, yLo, yHi, box)}
            fill="none"
            stroke="#F2A900"
            strokeWidth="3"
          />
          {C2.map((v, i) => {
            const x = box.x + (i / (C2.length - 1)) * box.w;
            const y = box.y + (1 - (v - yLo) / (yHi - yLo)) * box.h;
            return <circle key={i} cx={x} cy={y} r="3.5" fill="#14161A" />;
          })}
        </svg>
      </div>
    );
  }

  // Honest: wide, short, y from 0.
  const box = { x: 48, y: 16, w: 470, h: 150 };
  const yLo = 0;
  const yHi = 130;
  return (
    <div>
      <p className="mb-4 font-mono text-[13px]">Monthly revenue (index, Jan = 100)</p>
      <svg viewBox="0 0 540 210" className="w-full" role="img" aria-label={label}>
        <line x1="48" y1="16" x2="48" y2="176" stroke="#14161A" strokeWidth="2" />
        <line x1="48" y1="176" x2="528" y2="176" stroke="#14161A" strokeWidth="2" />
        <text x="42" y="20" textAnchor="end" fontSize="11" fontFamily="monospace">
          130
        </text>
        <text x="42" y="176" textAnchor="end" fontSize="11" fontFamily="monospace">
          0
        </text>
        <polyline points={line(C2, yLo, yHi, box)} fill="none" stroke="#F2A900" strokeWidth="3" />
        {C2.map((v, i) => {
          const x = box.x + (i / (C2.length - 1)) * box.w;
          const y = box.y + (1 - (v - yLo) / (yHi - yLo)) * box.h;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="3.5" fill="#14161A" />
              <text x={x} y="194" textAnchor="middle" fontSize="11" fontFamily="monospace">
                {C2_LABELS[i]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ---- Case 3: dual axis --------------------------------------------------- */

function DualChart({ honest }: { honest: boolean }) {
  const box = { x: 54, y: 18, w: 420, h: 170 };
  // Misleading: each series scaled to its own range (0–100 ice, 0–10 shark).
  // Honest: both on a single 0–100 scale.
  const iceLo = 0;
  const iceHi = 100;
  const sharkLo = 0;
  const sharkHi = honest ? 100 : 10;

  const label = honest
    ? 'Line chart with ice-cream sales and shark sightings on one shared 0 to 100 scale; shark sightings stay near the bottom.'
    : 'Line chart with ice-cream sales on a left 0 to 100 axis and shark sightings on a right 0 to 10 axis; the two lines appear to track together.';

  return (
    <div>
      <p className="mb-2 font-mono text-[13px]">Ice-cream sales vs. shark sightings, Jan–Jun</p>
      <div className="mb-3 flex flex-wrap gap-4 text-sm font-semibold">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 border border-ink" style={{ background: '#F2A900' }} />
          Ice-cream sales (k)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 border border-ink" style={{ background: '#14161A' }} />
          Shark sightings
        </span>
      </div>
      <svg viewBox="0 0 540 230" className="w-full" role="img" aria-label={label}>
        {/* axes */}
        <line x1="54" y1="18" x2="54" y2="188" stroke="#14161A" strokeWidth="2" />
        <line x1="54" y1="188" x2="486" y2="188" stroke="#14161A" strokeWidth="2" />
        {!honest && (
          <line x1="486" y1="18" x2="486" y2="188" stroke="#14161A" strokeWidth="2" />
        )}
        {/* left axis labels (ice) */}
        <text x="48" y="22" textAnchor="end" fontSize="11" fontFamily="monospace" fill="#7A4F00">
          100
        </text>
        <text x="48" y="188" textAnchor="end" fontSize="11" fontFamily="monospace" fill="#7A4F00">
          0
        </text>
        {/* right axis labels (shark) — only when dual */}
        {!honest && (
          <>
            <text x="492" y="22" textAnchor="start" fontSize="11" fontFamily="monospace">
              10
            </text>
            <text x="492" y="188" textAnchor="start" fontSize="11" fontFamily="monospace">
              0
            </text>
          </>
        )}
        {/* ice-cream line (amber) */}
        <polyline
          points={line(C3_ICE, iceLo, iceHi, box)}
          fill="none"
          stroke="#F2A900"
          strokeWidth="3"
        />
        {/* shark line (ink) */}
        <polyline
          points={line(C3_SHARK, sharkLo, sharkHi, box)}
          fill="none"
          stroke="#14161A"
          strokeWidth="3"
          strokeDasharray="6 4"
        />
        {C2_LABELS.map((lab, i) => {
          const x = box.x + (i / (C2_LABELS.length - 1)) * box.w;
          return (
            <text key={lab} x={x} y="206" textAnchor="middle" fontSize="11" fontFamily="monospace">
              {lab}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
