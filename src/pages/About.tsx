import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/Container';

/** One titled block in the About page, with a mono eyebrow label. */
function Section({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`about-${label}`}>
      <div className="eyebrow mb-2 text-sm">{label}</div>
      <h2 id={`about-${label}`} className="mb-4 text-2xl font-extrabold sm:text-3xl">
        {title}
      </h2>
      <div className="max-w-[720px] text-[15px] leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

const ARC: { step: string; detail: string }[] = [
  { step: 'Investigate', detail: 'Meet a realistic claim and make a first judgment.' },
  { step: 'Predict', detail: 'Commit to what should happen before you look.' },
  { step: 'Experiment', detail: 'Change the data, a parameter, or the study design yourself.' },
  { step: 'Observe', detail: 'Compare what happened with your prediction.' },
  { step: 'Understand', detail: 'Name the mechanism, the assumptions, and the alternatives.' },
  { step: 'Apply', detail: 'Reason about a fresh scenario and defend a plain-language verdict.' },
];

/** The About & methodology page: mission, scope, data policy, privacy and credits. */
export default function About() {
  return (
    <div>
      <div className="bg-gradient-to-br from-[#201c38] to-[#2d2550] text-paper">
        <Container className="py-12">
          <div className="eyebrow mb-3 text-paper/70">About &amp; methodology</div>
          <h1 className="headline m-0 text-5xl sm:text-7xl">About DataLens</h1>
          <p className="mt-5 max-w-[680px] text-lg leading-relaxed text-paper/90">
            DataLens is a free, browser-based lab for data literacy — a place to build the reasoning
            habits that turn numbers into understanding. It grew out of a DataJam course project and
            is open to anyone who wants to see beyond the numbers.
          </p>
        </Container>
      </div>

      <Container className="py-12">
        <div className="flex flex-col gap-12">
          <Section label="Mission" title="What DataLens is for">
            <ul className="list-disc space-y-2 pl-5">
              <li>Build intuition for foundational statistical ideas through hands-on experimentation.</li>
              <li>Spot misleading graphs, biased samples, missing context, and unsupported claims.</li>
              <li>
                Tell the difference between association and causation, and see where assumptions and
                study design come in.
              </li>
              <li>
                Help DataJam teams make better methodological choices and describe their limitations
                honestly.
              </li>
              <li>Stay accessible — no prior coding or advanced mathematics required.</li>
            </ul>
          </Section>

          <Section label="Scope" title="What it is not">
            <p className="mb-3">
              Being honest about scope is part of data literacy, so DataLens is deliberately not:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>a replacement for a full statistics course, statistical software, or a data notebook;</li>
              <li>a tool that decides whether any given real-world claim is true;</li>
              <li>a way to prove causation from observation alone, without defensible assumptions;</li>
              <li>an account system, social network, or instructor-analytics dashboard.</li>
            </ul>
          </Section>

          <Section label="Method" title="How each exhibit works">
            <p className="mb-4">
              Every module follows the same six-step arc, with immediate feedback and a takeaway you
              can carry to the next problem. Wrong answers get a constructive hint, never just a
              score.
            </p>
            <ol className="space-y-3">
              {ARC.map((a, i) => (
                <li key={a.step} className="flex gap-3">
                  <span className="mt-0.5 shrink-0 rounded-md bg-gradient-to-br from-detective to-detective-deep px-2 py-0.5 font-mono text-xs font-semibold text-[#3a1c00]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <strong>{a.step}.</strong> {a.detail}
                  </span>
                </li>
              ))}
            </ol>
          </Section>

          <Section label="Data policy" title="How we handle data">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Most exhibits use <strong>synthetic (made-up) data</strong>, built to make one idea
                clear. Synthetic data is <strong>always labeled</strong> as such, and every module
                carries a data-origin tag and a short model note.
              </li>
              <li>If an exhibit ever draws on real data, its source is credited.</li>
              <li>
                Copy is written to avoid overclaiming: we say &ldquo;associated with&rdquo; rather
                than &ldquo;causes&rdquo; unless a module&rsquo;s own model defines the cause.
              </li>
            </ul>
          </Section>

          <Section label="Privacy" title="Your privacy">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Everything runs in your browser. There is no backend, no account, no login, and no
                payment.
              </li>
              <li>
                No trackers, no analytics, and no personal-data collection. A few modules remember a
                checklist only in your browser&rsquo;s local storage, which you can clear at any time.
              </li>
            </ul>
          </Section>

          <Section label="Limitations" title="What to keep in mind">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                The exhibits are deliberately clear-cut teaching examples. Real data is usually
                messier and often combines several issues at once.
              </li>
              <li>
                DataLens builds reasoning habits — it is not a substitute for careful analysis or
                domain expertise.
              </li>
              <li>
                Some modules and pages are still in development. Where that is true, they are marked
                as such rather than hidden.
              </li>
            </ul>
          </Section>

          <Section label="Colophon" title="Credits &amp; build">
            <ul className="list-disc space-y-2 pl-5">
              <li>Built as a DataJam course project.</li>
              <li>
                Open source — the code lives at{' '}
                <a
                  href="https://github.com/Anuj-Khadka/DataLens"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold"
                >
                  github.com/Anuj-Khadka/DataLens
                </a>
                .
              </li>
              <li>
                Made with React, TypeScript, Vite and Tailwind CSS. Charts are hand-drawn SVG.
                Typefaces: Archivo and JetBrains Mono.
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/glossary"
                className="rounded-full border border-line bg-card px-5 py-2.5 font-bold text-ink no-underline shadow-soft"
              >
                Browse the glossary →
              </Link>
              <Link
                to="/modules/average-trap"
                className="rounded-full bg-gradient-to-br from-detective to-detective-deep px-5 py-2.5 font-bold text-[#3a1c00] no-underline shadow-soft"
              >
                Start an investigation →
              </Link>
            </div>
          </Section>
        </div>
      </Container>
    </div>
  );
}
