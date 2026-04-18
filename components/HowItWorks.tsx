const steps = [
  {
    step: '01',
    title: 'Pick a stack',
    body: 'Start from a curated protocol or build your own from the peptide library.',
  },
  {
    step: '02',
    title: 'Log your shots',
    body: 'Reconstitute once. Log doses in seconds. Exact insulin-syringe units calculated for you.',
  },
  {
    step: '03',
    title: 'See your results vs community',
    body: 'Your timeline alongside everyone else running the same stack - same dose, same week.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How it works</h2>
      </div>
      <ol className="grid gap-4 sm:grid-cols-3">
        {steps.map((s) => (
          <li
            key={s.step}
            className="rounded-xl border border-ink-800 bg-ink-900/60 p-6"
          >
            <div className="text-sm font-medium text-accent-400">{s.step}</div>
            <h3 className="mt-2 text-lg font-semibold text-ink-50">{s.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-100/70">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
