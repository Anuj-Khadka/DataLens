import { Link } from 'react-router-dom';
import Container from '../components/Container';
import HeroExhibit from '../components/HeroExhibit';
import LabCard from '../components/LabCard';
import { STEP_LABELS } from '../content/types';

const DETECTIVE_ART = (
  <svg width="220" height="120" viewBox="0 0 220 120" aria-hidden="true">
    <rect x="20" y="70" width="28" height="40" fill="#14161A" />
    <rect x="58" y="50" width="28" height="60" fill="#14161A" />
    <rect x="96" y="60" width="28" height="50" fill="#14161A" />
    <rect x="134" y="20" width="28" height="90" fill="#14161A" />
    <circle cx="150" cy="50" r="34" fill="none" stroke="#FFFFFF" strokeWidth="6" />
    <line x1="174" y1="74" x2="200" y2="100" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
  </svg>
);

const STATPLAY_ART = (
  <svg width="220" height="120" viewBox="0 0 220 120" aria-hidden="true">
    <g fill="#FFFFFF">
      <circle cx="40" cy="104" r="7" />
      <circle cx="58" cy="104" r="7" />
      <circle cx="58" cy="86" r="7" />
      <circle cx="76" cy="104" r="7" />
      <circle cx="76" cy="86" r="7" />
      <circle cx="76" cy="68" r="7" />
      <circle cx="94" cy="104" r="7" />
      <circle cx="94" cy="86" r="7" />
      <circle cx="94" cy="68" r="7" />
      <circle cx="94" cy="50" r="7" />
      <circle cx="112" cy="104" r="7" />
      <circle cx="112" cy="86" r="7" />
      <circle cx="112" cy="68" r="7" />
      <circle cx="112" cy="50" r="7" />
      <circle cx="112" cy="32" r="7" />
      <circle cx="130" cy="104" r="7" />
      <circle cx="130" cy="86" r="7" />
      <circle cx="130" cy="68" r="7" />
      <circle cx="130" cy="50" r="7" />
      <circle cx="148" cy="104" r="7" />
      <circle cx="148" cy="86" r="7" />
      <circle cx="148" cy="68" r="7" />
      <circle cx="166" cy="104" r="7" />
      <circle cx="166" cy="86" r="7" />
      <circle cx="184" cy="104" r="7" />
    </g>
    <circle cx="94" cy="32" r="7" fill="#F2A900" />
  </svg>
);

const CAUSATION_ART = (
  <svg width="220" height="120" viewBox="0 0 220 120" aria-hidden="true">
    <line x1="110" y1="30" x2="45" y2="92" stroke="#FFFFFF" strokeWidth="4" />
    <line x1="110" y1="30" x2="175" y2="92" stroke="#FFFFFF" strokeWidth="4" />
    <line x1="62" y1="96" x2="158" y2="96" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="8 7" />
    <circle cx="110" cy="26" r="18" fill="#F2A900" stroke="#14161A" strokeWidth="3" />
    <circle cx="42" cy="96" r="18" fill="#FFFFFF" />
    <circle cx="178" cy="96" r="18" fill="#FFFFFF" />
  </svg>
);

const JOURNEY_STOPS = [
  {
    tag: 'STOP 1 · DETECTIVE',
    title: 'The school’s claim',
    body: 'A chart links hours studied to grades. How strong is the conclusion?',
    accent: 'border-t-detective',
    tagColor: 'text-detective-text',
  },
  {
    tag: 'STOP 2 · STATPLAY',
    title: 'Bend the scatterplot',
    body: 'Add noise and outliers. Watch the correlation and fitted line move.',
    accent: 'border-t-statplay',
    tagColor: 'text-statplay',
  },
  {
    tag: 'STOP 3 · CAUSATION',
    title: 'Who studies longer?',
    body: 'Reveal motivation, sleep and tutoring. Then run a randomized trial.',
    accent: 'border-t-causation',
    tagColor: 'text-causation',
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <Container className="flex flex-wrap items-center gap-14 py-16">
        <div className="min-w-0 flex-[1_1_480px]">
          <div className="eyebrow mb-5 tracking-widest">Free · No login · 3–10 minute exhibits</div>
          <h1 className="headline m-0 text-6xl leading-[0.9] sm:text-[112px]">
            See beyond
            <br />
            the numbers.
          </h1>
          <p className="my-8 max-w-[520px] text-xl leading-relaxed">
            Every day someone hands you a statistic. DataLens is a hands-on lab where you pull those
            numbers apart, run the experiment yourself, and decide what the evidence actually
            supports.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/modules/average-trap"
              className="border-2 border-ink bg-detective px-6 py-4 text-[17px] font-extrabold text-ink no-underline"
            >
              Take the 3-minute case
            </Link>
            <Link
              to="/datajam"
              className="border-2 border-ink bg-card px-6 py-4 text-[17px] font-bold text-ink no-underline"
            >
              I&rsquo;m on a DataJam team
            </Link>
          </div>
        </div>
        <HeroExhibit />
      </Container>

      {/* How every exhibit works */}
      <div className="border-y-2 border-ink bg-ink text-paper">
        <Container className="flex flex-wrap items-center gap-x-10 gap-y-3 py-4 font-mono">
          <span className="text-[13px] text-detective">HOW EVERY EXHIBIT WORKS</span>
          {STEP_LABELS.map((label, i) => (
            <span key={label} className="text-sm">
              {String(i + 1).padStart(2, '0')} {label}
            </span>
          ))}
        </Container>
      </div>

      {/* Three labs */}
      <Container className="pb-10 pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="headline m-0 text-5xl sm:text-6xl">
            Three labs.
            <br />
            One way of thinking.
          </h2>
          <p className="m-0 max-w-[420px] text-[17px] leading-relaxed">
            Question a claim in Detective, test the idea behind it in StatPlay, then ask why it
            happens in Causation Lab.
          </p>
        </div>
        <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          <LabCard
            environment="detective"
            art={DETECTIVE_ART}
            meta="D · 10 EXHIBITS"
            sample="Misleading graphs · Average trap · Survivorship"
          />
          <LabCard
            environment="statplay"
            art={STATPLAY_ART}
            meta="S · 10 SIMULATIONS"
            sample="Probability · Sampling · Correlation"
          />
          <LabCard
            environment="causation"
            art={CAUSATION_ART}
            meta="C · 10 MODELS"
            sample="Hidden variable · Simpson’s paradox"
          />
        </div>
      </Container>

      {/* Featured journey */}
      <Container className="py-14">
        <div className="eyebrow mb-3 tracking-widest">
          Featured journey · 25 min · Crosses all three labs
        </div>
        <h2 className="mb-8 text-4xl font-extrabold leading-tight sm:text-5xl">
          Does studying longer actually improve grades?
        </h2>
        <div className="grid border-2 border-ink bg-card [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
          {JOURNEY_STOPS.map((s) => (
            <div key={s.tag} className={`border-r-2 border-r-ink border-t-8 p-6 ${s.accent}`}>
              <div className={`font-mono text-xs font-semibold ${s.tagColor}`}>{s.tag}</div>
              <h3 className="my-2 text-xl">{s.title}</h3>
              <p className="m-0 text-[15px] leading-snug">{s.body}</p>
            </div>
          ))}
          <div className="border-t-8 border-t-ink bg-ink p-6 text-paper">
            <div className="font-mono text-xs font-semibold text-detective">FINAL CHALLENGE</div>
            <h3 className="my-2 text-xl">Write the verdict</h3>
            <p className="mb-3.5 text-[15px] leading-snug">
              Design a study and state a conclusion you can defend.
            </p>
            <Link to="/journeys/studying-grades" className="font-bold text-paper">
              Begin journey →
            </Link>
          </div>
        </div>
      </Container>

      {/* DataJam CTA */}
      <Container className="pb-20 pt-4">
        <div className="flex flex-wrap border-2 border-ink bg-card">
          <div className="box-border flex-[1_1_340px] border-r-2 border-ink p-9">
            <div className="eyebrow mb-3 tracking-widest">For DataJam teams &amp; mentors</div>
            <h2 className="mb-3.5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Stuck at a stage? There&rsquo;s an exhibit for it.
            </h2>
            <p className="mb-5 text-base leading-relaxed">
              Every exhibit has its own link. Mentors can send one in seconds; students never need an
              account.
            </p>
            <Link
              to="/datajam"
              className="inline-block bg-ink px-5 py-3.5 font-bold text-paper no-underline"
            >
              Open the Research Companion →
            </Link>
          </div>
          <div className="grid flex-[2_1_520px] [grid-template-columns:repeat(auto-fit,minmax(160px,1fr))]">
            {[
              'Develop a question',
              'Understand the data',
              'Analyze',
              'Visualize',
              'Draw conclusions',
              'Present findings',
            ].map((stage, i) => (
              <div key={stage} className="border-b-2 border-r-2 border-ink p-6">
                <div className="font-mono text-2xl font-semibold">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="mt-2 font-bold">{stage}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
