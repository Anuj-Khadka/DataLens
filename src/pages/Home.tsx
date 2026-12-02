const ENVIRONMENTS = [
  {
    tag: 'DATA DETECTIVE',
    title: 'Investigate the evidence',
    body: 'Examine real-looking claims and decide what the numbers actually support.',
    className: 'bg-detective text-ink',
  },
  {
    tag: 'STATPLAY',
    title: 'Experiment with statistics',
    body: 'Generate data, change parameters, and watch how statistics behave.',
    className: 'bg-statplay text-paper',
  },
  {
    tag: 'CAUSATION LAB',
    title: 'Explore why things happen',
    body: 'Separate association from cause with hidden variables and study design.',
    className: 'bg-causation text-paper',
  },
] as const;

export default function Home() {
  return (
    <div>
      <section className="border-2 border-ink bg-card p-6 shadow-offset sm:p-10">
        <p className="eyebrow">A data-literacy lab</p>
        <h1 className="headline mt-3 text-5xl sm:text-7xl">See beyond the numbers</h1>
        <p className="mt-5 max-w-prose text-lg">
          DataLens is a free, browser-based lab for reading data critically. Start with a
          realistic claim, experiment with the evidence, and learn to reach a conclusion you
          can defend.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="environments-heading">
        <h2 id="environments-heading" className="eyebrow mb-4">
          Three connected environments
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {ENVIRONMENTS.map((env) => (
            <article key={env.tag} className={`border-2 border-ink p-6 ${env.className}`}>
              <p className="eyebrow">{env.tag}</p>
              <h3 className="headline mt-2 text-2xl">{env.title}</h3>
              <p className="mt-3 text-sm">{env.body}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="mt-10 font-mono text-xs uppercase tracking-wide text-ink/60">
        Scaffold placeholder · modules land in the next build steps
      </p>
    </div>
  );
}
