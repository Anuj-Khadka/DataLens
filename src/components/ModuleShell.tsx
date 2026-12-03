import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { InteractionComponent, LearningModule } from '../content/types';
import { ENVIRONMENTS } from '../content/environments';
import Container from './Container';
import StepBar from './StepBar';
import PredictBlock from './PredictBlock';
import VerdictBlock from './VerdictBlock';
import Takeaway from './Takeaway';
import RelatedLinks from './RelatedLinks';

const DATA_ORIGIN_LABEL: Record<LearningModule['dataOrigin'], string> = {
  synthetic: 'SYNTHETIC DATA',
  public: 'PUBLIC DATA',
  licensed: 'LICENSED DATA',
};

/**
 * The reusable module template: breadcrumb + reset, colored title band, six-step
 * progress bar, and the two-column body. The interaction component renders the
 * Experiment/Observe workspace; the shell owns Predict, Verdict, Takeaway and
 * Apply, plus the shared progress and reset state.
 */
export default function ModuleShell({
  module,
  Interaction,
}: {
  module: LearningModule;
  Interaction: InteractionComponent;
}) {
  const env = ENVIRONMENTS[module.environment];

  const [predictId, setPredictId] = useState<string | null>(null);
  const [verdictId, setVerdictId] = useState<string | null>(null);
  const [interactionStep, setInteractionStep] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);

  const stepsFilled = Math.max(
    1,
    predictId ? 2 : 1,
    interactionStep,
    verdictId ? 5 : 0,
  );

  const reset = () => {
    setPredictId(null);
    setVerdictId(null);
    setInteractionStep(1);
    setResetSignal((n) => n + 1);
  };

  const metaLine = [
    env.label,
    module.difficulty,
    `${module.estimatedMinutes} min`,
    DATA_ORIGIN_LABEL[module.dataOrigin],
  ]
    .join(' · ')
    .toUpperCase();

  return (
    <article>
      {/* Breadcrumb + reset */}
      <div className="border-b border-line bg-card/70 backdrop-blur-sm">
        <Container className="flex flex-wrap items-center gap-4 py-3.5">
          <span className="font-mono text-[13px]">
            <Link to="/">DataLens</Link> / <Link to={env.path}>{env.label}</Link> /{' '}
            {module.exhibitTag}
          </span>
          <span className="flex-1" />
          <button
            type="button"
            onClick={reset}
            className="min-h-[44px] cursor-pointer rounded-full border border-line bg-card px-4 font-bold shadow-soft"
          >
            ↺ Reset exhibit
          </button>
        </Container>
      </div>

      {/* Title band */}
      <div className={env.band}>
        <Container className="flex flex-wrap items-end gap-x-12 gap-y-6 py-9">
          <div className="flex-[1_1_520px]">
            <div className="mb-3.5 flex items-center gap-2.5">
              <span className={`rounded-lg px-2.5 py-1.5 font-mono text-sm font-semibold ${env.chip}`}>
                {module.exhibitTag}
              </span>
              <span className="font-mono text-[13px] font-semibold">{metaLine}</span>
            </div>
            <h1 className="headline m-0 text-5xl sm:text-7xl">{module.title}</h1>
          </div>
          <p className="m-0 flex-[1_1_360px] text-lg leading-relaxed">
            <strong>You&rsquo;ll learn:</strong> {module.objectives[0] ?? module.summary}
          </p>
        </Container>
      </div>

      {/* Step bar */}
      <Container>
        <StepBar current={stepsFilled} />
      </Container>

      {/* Body */}
      <Container className="flex flex-wrap items-start gap-8 py-10 pb-16">
        <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-7">
          {/* 01 Investigate — the claim/scenario */}
          <section className="panel p-7">
            <div className="eyebrow mb-2">01 · Investigate</div>
            <p className="m-0 text-[17px] leading-relaxed">{module.scenario}</p>
          </section>

          {/* 02 Predict */}
          {module.predict && (
            <PredictBlock
              question={module.predict}
              selectedId={predictId}
              onSelect={setPredictId}
            />
          )}

          {/* 03 Experiment + 04 Observe — owned by the interaction */}
          <Interaction
            key={resetSignal}
            module={module}
            resetSignal={resetSignal}
            onProgress={(step) => setInteractionStep((cur) => Math.max(cur, step))}
          />
        </div>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-6">
          {module.questions[0] && (
            <VerdictBlock
              question={module.questions[0]}
              selectedId={verdictId}
              onSelect={setVerdictId}
            />
          )}
          <Takeaway>{module.takeaway}</Takeaway>
          <RelatedLinks
            relatedModuleIds={module.relatedModuleIds}
            applyPrompt={module.applyPrompt}
            modelNote={module.modelNote}
          />
        </aside>
      </Container>
    </article>
  );
}
