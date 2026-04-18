const items = [
  {
    title: 'Curated protocol library',
    body: 'Hand-picked stacks for recovery, fat loss, skin, and growth hormone. Clear doses, frequencies, and timelines - not random forum screenshots.',
  },
  {
    title: 'Community outcomes',
    body: 'See how your progress compares to everyone else running the same stack. Weeks-in, dose, reported effects - the data the forums cannot give you.',
  },
  {
    title: 'Reconstitution math, right',
    body: 'Tell us your vial mg and BAC water volume. Get the exact unit mark on your insulin syringe. No napkin math, no guesswork.',
  },
];

export function WhyStack() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Why Stack</h2>
        <p className="mt-3 text-ink-100/70">
          Six tracker apps already exist. Here is what they do not.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <div
            key={it.title}
            className="rounded-xl border border-ink-800 bg-ink-900/60 p-6 transition hover:border-accent-500/60"
          >
            <h3 className="text-lg font-semibold text-ink-50">{it.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-100/70">{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
